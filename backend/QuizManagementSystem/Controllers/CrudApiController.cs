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
        //public async Task<IActionResult> Login(LoginRequest request)
        //{
        //    LoginResponse response = new LoginResponse();
        //    try
        //    {
        //        response = await _crudAppSL.Login(request);
        //        if (!response.IsSuccess)
        //        {
        //            return BadRequest(new { response.IsSuccess, response.Message });
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        response.IsSuccess = false;
        //        response.Message = ex.Message;
        //        _logger.LogError($"Login error: {ex.Message}");
        //        return BadRequest(new { response.IsSuccess, response.Message });
        //    }
        //    return Ok(new { response.IsSuccess, response.Message });
        //}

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
    }
}
    
