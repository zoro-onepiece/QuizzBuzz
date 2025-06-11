using System.Threading.Tasks;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using Microsoft.AspNetCore.Http;
using Newtonsoft.Json;
using Microsoft.AspNetCore.Mvc;
using ASP.NETCOREWEBAPICRUD.RepositoryLayer;
using Microsoft.EntityFrameworkCore;
using QuizManagementSystem.CommonLayer.Models;
using System.Text.Json;
using System.Text.Json.Nodes;
using BCrypt.Net;

namespace ASP.NETCOREWEBAPICRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CrudController : ControllerBase
    {  //n
        
        public readonly ICrudAppSL _crudAppSL;
        public readonly ILogger<CrudController> _logger;
        public CrudController(ICrudAppSL crudAppSL, ILogger<CrudController> logger)
        {
            _crudAppSL = crudAppSL;
            _logger = logger;
        }


        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] JsonElement data)
        {
            try
            {
                if (!data.TryGetProperty("Username", out var usernameEl) || !data.TryGetProperty("Password", out var passwordEl))
                    return BadRequest(new { message = "Missing username or password." });
                string username = usernameEl.GetString();
                string password = passwordEl.GetString();
                // Try to find user as admin (teacher)
                Admin admin = await GetAdminByUsernameOrEmail(username);
                if (admin != null)
                {
                    if (PasswordVerificationStrategy.Verify(password, admin.password_hash))
                        return Ok(new { message = "Login successful!", role = "teacher", ID = admin.ID });
                    else
                        return Unauthorized(new { message = "Invalid password." });
                }
                // Try to find user as student
                Student student = await GetStudentByUsernameOrEmail(username);
                if (student != null)
                {
                    if (PasswordVerificationStrategy.Verify(password, student.password_hash))
                        return Ok(new { message = "Login successful!", role = "student", regNumber = student.regNumber });
                    else
                        return Unauthorized(new { message = "Invalid password." });
                }
                return Unauthorized(new { message = "User not found." });
            }
            catch (Exception ex)
            {
                _logger.LogError($"Login error: {ex.Message}");
                return StatusCode(500, $"Login failed: {ex.Message}");
            }
        }

        [HttpGet("questions")]
        public async Task<ActionResult<IEnumerable<object>>> GetQuestions()
        {
            try
            {
                var questions = await _crudAppSL.GetQuestions();
                return Ok(questions);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching questions: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

//     [HttpGet("published/{teacherId}")]
// public async Task<IActionResult> GetPublishedQuizzesByTeacher(int teacherId)
// {
//     var quizzes = await _quizService.GetPublishedQuizzesByTeacher(teacherId);
//     return Ok(quizzes);
// }



        [HttpGet("questions/quiz/{quizId}")]
        public async Task<ActionResult<IEnumerable<object>>> GetQuestionsByQuiz(int quizId)
        {
            try
            {
                var questions = await _crudAppSL.GetQuestionsByQuiz(quizId);
                return Ok(questions);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching questions for quiz {quizId}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("questions/{id}")]
        public async Task<ActionResult<object>> GetQuestion(int id)
        {
            try
            {
                var question = await _crudAppSL.GetQuestionById(id);
                if (question == null) return NotFound();
                return Ok(question);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching question {id}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPost("questions")]
        public async Task<ActionResult<object>> CreateQuestion([FromBody] JsonElement data)
        {
            try
            {
                if (data.ValueKind == JsonValueKind.Undefined || data.ValueKind == JsonValueKind.Null)
                    return BadRequest("Request body is missing.");

                if (!data.TryGetProperty("question", out var questionElement))
                    return BadRequest("Missing 'question' in request body.");
                if (!data.TryGetProperty("options", out var optionsElement))
                    return BadRequest("Missing 'options' in request body.");

                var question = JsonConvert.DeserializeObject<Question>(questionElement.GetRawText());
                var options = JsonConvert.DeserializeObject<List<Options>>(optionsElement.GetRawText());

                // Save question with placeholder correct answer
                var originalCorrectAnswer = question.Correct_Answer;
                question.Correct_Answer = 0;
                int questionId = await _crudAppSL.InsertQuestion(question);

                // Insert options and collect their IDs
                var optionIdList = new List<int>();
                foreach (var option in options)
                {
                    option.Question_ID = questionId;
                    int optionId = await _crudAppSL.InsertOption(option);
                    optionIdList.Add(optionId);
                }

                // Update question with the correct Option_ID for Correct_Answer
                if (optionIdList.Count > 0 && originalCorrectAnswer >= 0 && originalCorrectAnswer < optionIdList.Count)
                {
                    int correctOptionId = optionIdList[originalCorrectAnswer];
                    await _crudAppSL.UpdateQuestionCorrectAnswer(questionId, correctOptionId);
                }

                var createdQuestion = await _crudAppSL.GetQuestionById(questionId);
                return CreatedAtAction(nameof(GetQuestion), new { id = questionId }, createdQuestion);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error creating question: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPut("questions/{id}")]
        public async Task<IActionResult> UpdateQuestion(int id, [FromBody] System.Text.Json.JsonElement data)
        {
            try
            {
                if (!data.TryGetProperty("question", out var questionElement))
                    return BadRequest("Missing 'question' in request body.");
                if (!data.TryGetProperty("options", out var optionsElement))
                    return BadRequest("Missing 'options' in request body.");

                var question = Newtonsoft.Json.JsonConvert.DeserializeObject<Question>(questionElement.GetRawText());
                var options = Newtonsoft.Json.JsonConvert.DeserializeObject<List<Options>>(optionsElement.GetRawText());

                if (id != question.Question_ID) return BadRequest("Question ID mismatch");

                await _crudAppSL.UpdateQuestion(question);
                await _crudAppSL.DeleteOptionsByQuestion(id);
                foreach (var option in options)
                {
                    option.Question_ID = id;
                    await _crudAppSL.InsertOption(option);
                }

                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error updating question {id}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpDelete("questions/{id}")]
        public async Task<IActionResult> DeleteQuestion(int id)
        {
            try
            {
                var result = await _crudAppSL.DeleteQuestion(id);
                if (result == 0) return NotFound();
                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error deleting question {id}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        // Quizzes
        [HttpGet("quizzes")]
        public async Task<ActionResult<IEnumerable<Quiz>>> GetQuizzes()
        {
            try
            {
                var quizzes = await _crudAppSL.GetQuizzes();
                return Ok(quizzes);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching quizzes: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("quizzes/active")]
        public async Task<ActionResult<Quiz>> GetActiveQuiz()
        {
            try
            {
                var now = DateTime.Now;
                var quiz = await _crudAppSL.GetActiveQuiz(now);
                if (quiz == null) return NotFound();
                return Ok(quiz);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching active quiz: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("quizzes/{id}")]
        public async Task<ActionResult<Quiz>> GetQuiz(int id)
        {
            try
            {
                var quiz = await _crudAppSL.GetQuizById(id);
                if (quiz == null) return NotFound();
                return Ok(quiz);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching quiz {id}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPost("quizzes")]
        public async Task<ActionResult<Quiz>> CreateQuiz([FromBody] Quiz quiz)
        {
            try
            {
                int quizId = await _crudAppSL.InsertQuiz(quiz);
                var createdQuiz = await _crudAppSL.GetQuizById(quizId);
                return CreatedAtAction(nameof(GetQuiz), new { id = quizId }, createdQuiz);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error creating quiz: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpPut("quizzes/{id}")]
        public async Task<IActionResult> UpdateQuiz(int id, [FromBody] dynamic data)
        {
            try
            {
                var quiz = await _crudAppSL.GetQuizById(id);
                if (quiz == null) return NotFound();

                if (data.is_published != null)
                {
                    await _crudAppSL.UpdateQuizPublishStatus(id, data.is_published);
                }
                else
                {
                    quiz.Title = data.Title;
                    quiz.Creation_Date = data.creation_Date;
                    quiz.Duration = data.duration;
                    quiz.No_of_Attempts = data.no_of_Attempts;
                    quiz.Total_Marks = data.total_Marks;
                    await _crudAppSL.UpdateQuiz(quiz);
                }

                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error updating quiz {id}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpDelete("quizzes/{id}")]
        public async Task<IActionResult> DeleteQuiz(int id)
        {
            try
            {
                var result = await _crudAppSL.DeleteQuiz(id);
                if (result == 0) return NotFound();
                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error deleting quiz {id}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        // --- Design Patterns for Quiz Management ---
        // Factory Pattern: For creating Question objects from DB/API
        public static class QuestionFactory
        {
            public static Question Create(dynamic dbRow)
            {
                return new Question
                {
                    Question_ID = dbRow.Question_ID ?? dbRow.question_ID ?? dbRow.question_id,
                    Quiz_ID = dbRow.Quiz_ID ?? dbRow.quiz_ID ?? dbRow.quiz_id,
                    Type = dbRow.Type ?? dbRow.type,
                    Statement = dbRow.Statement ?? dbRow.statement,
                    Marks = dbRow.Marks ?? dbRow.marks,
                    Correct_Answer = dbRow.Correct_Answer ?? dbRow.correct_Answer ?? dbRow.correct_answer,
                    Options = dbRow.Options ?? dbRow.options ?? new List<Options>()
                };
            }
        }

        // Iterator Pattern: For sequential access to questions
        public class QuestionIterator
        {
            private readonly List<Question> _questions;
            private int _position = 0;
            public QuestionIterator(List<Question> questions) => _questions = questions;
            public bool HasNext() => _position < _questions.Count;
            public Question Next() => _questions[_position++];
            public void Reset() => _position = 0;
        }

        // Strategy Pattern: For quiz marks validation
        public interface IQuizValidationStrategy
        {
            bool Validate(Quiz quiz, List<Question> questions, out string error);
        }
        public class TotalMarksValidationStrategy : IQuizValidationStrategy
        {
            public bool Validate(Quiz quiz, List<Question> questions, out string error)
            {
                int sum = questions.Sum(q => q.Marks);
                if (sum != quiz.Total_Marks)
                {
                    error = $"Total marks of all questions ({sum}) must equal quiz total marks ({quiz.Total_Marks}).";
                    return false;
                }
                error = null;
                return true;
            }
        }

        // --- API Endpoints using patterns ---
        [HttpGet("quizzes/{id}/questions")]
        public async Task<IActionResult> GetQuizQuestions(int id)
        {
            var questions = await _crudAppSL.GetQuestionsByQuiz(id);
            var result = questions.Select(q => {
                dynamic dq = q;
                var question = QuestionFactory.Create(dq.question);
                question.Options = ((IEnumerable<object>)dq.options)
                    .Select(opt => new Options {
                        Option_ID = (int)(opt.GetType().GetProperty("option_ID")?.GetValue(opt) ?? 0),
                        Option_Text = (string)(opt.GetType().GetProperty("option_Text")?.GetValue(opt) ?? string.Empty),
                        Question_ID = (int)(opt.GetType().GetProperty("question_ID")?.GetValue(opt) ?? 0)
                    }).ToList();
                return new {
                    question,
                    options = question.Options
                };
            }).ToList();
            return Ok(result);
        }

        [HttpPost("quizzes/{id}/publish")]
        public async Task<IActionResult> PublishQuiz(int id)
        {
            var quiz = await _crudAppSL.GetQuizById(id);
            if (quiz == null) return NotFound("Quiz not found.");
            if (quiz.is_published) return BadRequest("Quiz is already published.");

            // Get grouped questions with options
            var grouped = await _crudAppSL.GetQuestionsByQuiz(id);
            var questionList = grouped.Select(q => {
                dynamic dq = q;
                var question = new Question {
                    Question_ID = dq.question.Question_ID,
                    Quiz_ID = dq.question.Quiz_ID,
                    Type = dq.question.Type,
                    Statement = dq.question.Statement,
                    Correct_Answer = dq.question.Correct_Answer,
                    Marks = dq.question.Marks,
                    Options = ((IEnumerable<object>)dq.options).Select(optObj => {
                        dynamic opt = optObj;
                        return new Options {
                            Option_ID = opt.Option_ID,
                            Question_ID = opt.Question_ID,
                            Option_Text = opt.Option_Text
                        };
                    }).ToList()
                };
                return question;
            }).ToList();

            // Use Strategy Pattern for validation
            IQuizValidationStrategy validation = new TotalMarksValidationStrategy();
            if (!validation.Validate(quiz, questionList, out var error))
                return BadRequest(error);

            await _crudAppSL.UpdateQuizPublishStatus(id, true);
            return Ok("Quiz published!");
        }

        [HttpPost("results")]
        public async Task<IActionResult> SubmitResult([FromBody] Result result)
        {
            try
            {
                // Insert result into DB (implement this in your service/repo layer)
                await _crudAppSL.InsertResult(result);
                return Ok(new { message = "Result submitted successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error submitting result: {ex.Message}");
                return StatusCode(500, "Failed to submit result");
            }
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] JsonElement data)
        {
            try
            {
                if (!data.TryGetProperty("role", out var roleElement))
                    return BadRequest(new { message = "Missing role." });
                string role = roleElement.GetString();
                if (role == "student")
                {
                    var password = data.TryGetProperty("Password", out var pwEl) ? pwEl.GetString() : null;
                    var student = new Student
                    {
                        regNumber = data.TryGetProperty("regNumber", out var regNumEl) ? regNumEl.GetString() : null,
                        firstname = data.TryGetProperty("First_Name", out var fnEl) ? fnEl.GetString() : null,
                        lastname = data.TryGetProperty("Last_Name", out var lnEl) ? lnEl.GetString() : null,
                        username = data.TryGetProperty("Username", out var unEl) ? unEl.GetString() : null,
                        email = data.TryGetProperty("Email", out var emEl) ? emEl.GetString() : null,
                        password_hash = !string.IsNullOrEmpty(password) ? BCrypt.Net.BCrypt.HashPassword(password) : null
                    };
                    await _crudAppSL.InsertStudent(student);
                    return Ok(new { message = "Student registered successfully!" });
                }
                else if (role == "teacher")
                {
                    var password = data.TryGetProperty("Password", out var pwEl) ? pwEl.GetString() : null;
                    var admin = new Admin
                    {
                        First_Name = data.TryGetProperty("First_Name", out var fnEl) ? fnEl.GetString() : null,
                        Last_Name = data.TryGetProperty("Last_Name", out var lnEl) ? lnEl.GetString() : null,
                        Username = data.TryGetProperty("Username", out var unEl) ? unEl.GetString() : null,
                        Email = data.TryGetProperty("Email", out var emEl) ? emEl.GetString() : null,
                        password_hash = !string.IsNullOrEmpty(password) ? BCrypt.Net.BCrypt.HashPassword(password) : null,
                        is_active = true
                    };
                    int adminId = await _crudAppSL.InsertAdmin(admin);
                    if (adminId > 0 && data.TryGetProperty("Course_Name", out var cnEl) && data.TryGetProperty("Course_Code", out var ccEl))
                    {
                        var course = CourseFactory.Create(cnEl.GetString(), ccEl.GetString(), adminId);
                        var courseResult = await _crudAppSL.InsertCourse(course);
                        if (courseResult == 0)
                        {
                            _logger.LogError($"Failed to insert course for adminId {adminId}");
                        }
                    }
                    else
                    {
                        _logger.LogError($"Missing course data for teacher registration (adminId: {adminId})");
                    }
                    return Ok(new { message = "Teacher registered successfully! RedirectToLogin" });
                }
                else
                {
                    return BadRequest(new { message = "Invalid role." });
                }
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error in registration: {ex.Message}");
                return StatusCode(500, $"Registration failed: {ex.Message}");
            }
        }

        // Factory for Course creation
        public static class CourseFactory
        {
            public static Course Create(string name, string code, int adminId)
            {
                return new Course
                {
                    Name = name,
                    Course_Code = code,
                    admin_id = adminId
                };
            }
        }

        // Factory for getting Admin by username/email
        private async Task<Admin> GetAdminByUsernameOrEmail(string usernameOrEmail)
        {
            return await _crudAppSL.GetAdminByUsernameOrEmail(usernameOrEmail);
        }

        // Factory for getting Student by username/email
        private async Task<Student> GetStudentByUsernameOrEmail(string usernameOrEmail)
        {
            return await _crudAppSL.GetStudentByUsernameOrEmail(usernameOrEmail);
        }

        // Strategy for password verification
        public static class PasswordVerificationStrategy
        {
            public static bool Verify(string password, string hash)
            {
                return Admin.VerifyPassword(password, hash);
            }
        }

        // Factory for Teacher DTO
        public class TeacherDTO
        {
            public int id { get; set; }
            public string name { get; set; }
            public string courseCode { get; set; }
            public string courseName { get; set; }
        }
        private TeacherDTO MakeTeacherDTO(Admin admin, Course course)
        {
            return new TeacherDTO
            {
                id = admin.ID,
                name = $"{admin.First_Name} {admin.Last_Name}",
                courseCode = course?.Course_Code,
                courseName = course?.Name
            };
        }
        [HttpGet("teachers")]
        public async Task<IActionResult> GetAllTeachers()
        {
            // Get all admins and their courses
            var admins = await _crudAppSL.GetAllAdmins();
            var courses = await _crudAppSL.GetAllCourses();
            var teacherList = admins.Select(a =>
            {
                var course = courses.FirstOrDefault(c => c.admin_id == a.ID);
                return MakeTeacherDTO(a, course);
            }).ToList();
            return Ok(teacherList);
        }
        [HttpGet("teacher/{id}")]
        public async Task<IActionResult> GetTeacherById(int id)
        {
            var admin = await _crudAppSL.GetAdminById(id);
            if (admin == null) return NotFound();
            var course = (await _crudAppSL.GetAllCourses()).FirstOrDefault(c => c.admin_id == id);
            return Ok(MakeTeacherDTO(admin, course));
        }

        [HttpGet("quizzes/admin/{adminId}")]
        public async Task<ActionResult<IEnumerable<Quiz>>> GetQuizzesByAdmin(int adminId)
        {
            try
            {
                var quizzes = await _crudAppSL.GetQuizzesByAdmin(adminId);
                return Ok(quizzes);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching quizzes for admin {adminId}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("quizzes/published/{adminId}")]
        public async Task<ActionResult<IEnumerable<Quiz>>> GetPublishedQuizzesByAdmin(int adminId)
        {
            try
            {
                var quizzes = (await _crudAppSL.GetQuizzesByAdmin(adminId))
                    .Where(q => q.is_published)
                    .ToList();
                return Ok(quizzes);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error fetching published quizzes for admin {adminId}: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }
    }
}
    
