using System.Threading.Tasks;
using ASP.NETCOREWEBAPICRUD.Common_Utility;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using Microsoft.Extensions.Configuration;
using MySqlConnector;
using QuizManagementSystem.Common_Utility;
using QuizManagementSystem.CommonLayer.Models;
namespace ASP.NETCOREWEBAPICRUD.RepositoryLayer
{
    public class CrudAppRL : ICrudAppRL
    {

      private readonly DatabaseHelper _dbHelper;
        private readonly ILogger<CrudAppRL> _logger;

        public CrudAppRL(DatabaseHelper dbHelper, ILogger<CrudAppRL> logger)
        {
            _dbHelper = dbHelper;
            _logger = logger;
        }



        public async Task<int> InsertQuiz(Quiz quiz)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteInsertQuiz(connection, quiz);
        }

        public async Task<int> UpdateQuiz(Quiz quiz)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteUpdateQuiz(connection, quiz);
        }

        public async Task<int> UpdateQuizPublishStatus(int quizId, bool isPublished)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteUpdateQuizPublishStatus(connection, quizId, isPublished);
        }

        public async Task<int> DeleteQuiz(int quizId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteDeleteQuiz(connection, quizId);
        }

        public async Task<List<Quiz>> GetQuizzes()
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetQuizzes(connection);
        }

        public async Task<Quiz> GetQuizById(int quizId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetQuizById(connection, quizId);
        }

        public async Task<Quiz> GetActiveQuiz(DateTime currentTime)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetActiveQuiz(connection, currentTime);
        }

        public async Task<int> InsertQuestion(Question question)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteInsertQuestion(connection, question);
        }

        public async Task<int> UpdateQuestion(Question question)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteUpdateQuestion(connection, question);
        }

        public async Task<int> DeleteQuestion(int questionId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteDeleteQuestion(connection, questionId);
        }

        public async Task<List<object>> GetQuestions()
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetQuestions(connection);
        }

        public async Task<List<object>> GetQuestionsByQuiz(int quizId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetQuestionsByQuiz(connection, quizId);
        }

        public async Task<object> GetQuestionById(int questionId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetQuestionById(connection, questionId);
        }

        public async Task<int> InsertOption(Options option)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteInsertOption(connection, option);
        }

        public async Task<int> DeleteOptionsByQuestion(int questionId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteDeleteOptionsByQuestion(connection, questionId);
        }

        public async Task<int> UpdateQuestionCorrectAnswer(int questionId, int correctOptionId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteUpdateQuestionCorrectAnswer(connection, questionId, correctOptionId);
        }

        public async Task<int> InsertResult(Result result)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlConnector.MySqlCommand(@"INSERT INTO result (regNumber, Quiz_ID, Result_Date, Obtained_Marks, attempt_number, start_time, submit_time) VALUES (@regNumber, @Quiz_ID, @Result_Date, @Obtained_Marks, @attempt_number, @start_time, @submit_time);", connection);
            command.Parameters.AddWithValue("@regNumber", result.regNumber);
            command.Parameters.AddWithValue("@Quiz_ID", result.Quiz_ID);
            command.Parameters.AddWithValue("@Result_Date", result.Result_Date);
            command.Parameters.AddWithValue("@Obtained_Marks", result.Obtained_Marks);
            command.Parameters.AddWithValue("@attempt_number", result.attempt_number);
            command.Parameters.AddWithValue("@start_time", result.start_time);
            command.Parameters.AddWithValue("@submit_time", result.submit_time);
            return await command.ExecuteNonQueryAsync();
        }
    }
}

