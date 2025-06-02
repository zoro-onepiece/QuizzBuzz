using ASP.NETCOREWEBAPICRUD.RepositoryLayer;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.Common_Utility;
using System.Text.RegularExpressions;
using QuizManagementSystem.CommonLayer.Models;





namespace ASP.NETCOREWEBAPICRUD.ServiceLayer


{
    public class CrudAppSL : ICrudAppSL
    {
        public ICrudAppRL _crudAppRL;

        public readonly ILogger<CrudAppSL> _logger;
        public CrudAppSL(ICrudAppRL crudAppRL, ILogger<CrudAppSL> logger)
        {
            _crudAppRL = crudAppRL;
            _logger = logger;
        }



        //public async Task<LoginResponse> Login(LoginRequest request)
        //{
        //    _logger.LogInformation("Calling from service layer");
        //    return await _crudAppRL.Login(request);
        //}



      

        public async Task<int> InsertQuiz(Quiz quiz) => await _crudAppRL.InsertQuiz(quiz);
        public async Task<int> UpdateQuiz(Quiz quiz) => await _crudAppRL.UpdateQuiz(quiz);
        public async Task<int> UpdateQuizPublishStatus(int quizId, bool isPublished) => await _crudAppRL.UpdateQuizPublishStatus(quizId, isPublished);
        public async Task<int> DeleteQuiz(int quizId) => await _crudAppRL.DeleteQuiz(quizId);
        public async Task<List<Quiz>> GetQuizzes() => await _crudAppRL.GetQuizzes();
        public async Task<Quiz> GetQuizById(int quizId) => await _crudAppRL.GetQuizById(quizId);
        public async Task<Quiz> GetActiveQuiz(DateTime currentTime) => await _crudAppRL.GetActiveQuiz(currentTime);

        public async Task<int> InsertQuestion(Question question) => await _crudAppRL.InsertQuestion(question);
        public async Task<int> UpdateQuestion(Question question) => await _crudAppRL.UpdateQuestion(question);
        public async Task<int> DeleteQuestion(int questionId) => await _crudAppRL.DeleteQuestion(questionId);
        public async Task<List<object>> GetQuestions() => await _crudAppRL.GetQuestions();
        public async Task<List<object>> GetQuestionsByQuiz(int quizId)
        {
            var flatList = await _crudAppRL.GetQuestionsByQuiz(quizId);
            var grouped = flatList
                .GroupBy(r => ((dynamic)r).Question_ID)
                .Select(g => new {
                    question = new {
                        Question_ID = ((dynamic)g.First()).Question_ID,
                        Quiz_ID = ((dynamic)g.First()).Quiz_ID,
                        Type = ((dynamic)g.First()).Type,
                        Statement = ((dynamic)g.First()).Statement,
                        Correct_Answer = ((dynamic)g.First()).Correct_Answer,
                        Marks = ((dynamic)g.First()).Marks
                    },
                    options = g
                        .Where(x => ((dynamic)x).Option_ID != null)
                        .Select(x => new {
                            Option_ID = ((dynamic)x).Option_ID,
                            Option_Text = ((dynamic)x).Option_Text,
                            Question_ID = ((dynamic)x).Question_ID
                        }).ToList()
                })
                .ToList<object>();
            return grouped;
        }
        public async Task<object> GetQuestionById(int questionId) => await _crudAppRL.GetQuestionById(questionId);

        public async Task<int> InsertOption(Options option) => await _crudAppRL.InsertOption(option);
        public async Task<int> DeleteOptionsByQuestion(int questionId) => await _crudAppRL.DeleteOptionsByQuestion(questionId);
        public async Task<int> UpdateQuestionCorrectAnswer(int questionId, int correctOptionId) => await _crudAppRL.UpdateQuestionCorrectAnswer(questionId, correctOptionId);

        public async Task<int> InsertResult(Result result) => await _crudAppRL.InsertResult(result);

        public async Task<int> InsertStudent(Student student) => await _crudAppRL.InsertStudent(student);
        public async Task<int> InsertAdmin(Admin admin) => await _crudAppRL.InsertAdmin(admin);

        public async Task<int> InsertCourse(Course course) => await _crudAppRL.InsertCourse(course);

        public async Task<Admin> GetAdminByUsernameOrEmail(string usernameOrEmail)
        {
            return await _crudAppRL.GetAdminByUsernameOrEmail(usernameOrEmail);
        }
        public async Task<Student> GetStudentByUsernameOrEmail(string usernameOrEmail)
        {
            return await _crudAppRL.GetStudentByUsernameOrEmail(usernameOrEmail);
        }

        public async Task<List<Admin>> GetAllAdmins() => await _crudAppRL.GetAllAdmins();
        public async Task<List<Course>> GetAllCourses() => await _crudAppRL.GetAllCourses();
        public async Task<Admin> GetAdminById(int id) => await _crudAppRL.GetAdminById(id);

        public async Task<List<Quiz>> GetQuizzesByAdmin(int adminId) => await _crudAppRL.GetQuizzesByAdmin(adminId);




    }
}

