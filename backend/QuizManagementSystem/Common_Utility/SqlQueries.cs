using Microsoft.Extensions.Configuration;
using MySqlConnector;
using QuizManagementSystem.CommonLayer.Models;
using System;
using System.Collections.Generic;
using System.Reflection.Metadata.Ecma335;
using System.Threading.Tasks;
using System.Xml.Linq;
using System.Security.Cryptography;
using System.Text;

namespace ASP.NETCOREWEBAPICRUD.Common_Utility
{
    public class SqlQueries
    {
        private static readonly Dictionary<string, string> Queries = new Dictionary<string, string>();

        static SqlQueries()
        {
            try
            {
                var doc = XDocument.Load("Common_Utility/SqlQueries.xml");
                foreach (var query in doc.Descendants("Query"))
                {
                    Queries[query.Attribute("name").Value] = query.Value.Trim();
                }
                Console.WriteLine("Queries loaded successfully from SqlQueries.xml.");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Failed to load queries: {ex.Message}");
            }
        }

        public static string GetQuery(string name)
        {
            if (Queries.TryGetValue(name, out string query))
            {
                return query;
            }
            throw new KeyNotFoundException($"Query '{name}' not found in SqlQueries.xml");
        }

        // Quiz CRUD Methods
        public static async Task<int> ExecuteInsertQuiz(MySqlConnection connection, Quiz quiz)
        {
            using var command = new MySqlCommand(GetQuery("InsertQuiz"), connection);
            command.Parameters.AddWithValue("@QuizTitle", quiz.Title);
            command.Parameters.AddWithValue("@CreationDate", quiz.Creation_Date);
            command.Parameters.AddWithValue("@Duration", quiz.Duration);
            command.Parameters.AddWithValue("@NoOfAttempts", quiz.No_of_Attempts);
            command.Parameters.AddWithValue("@TotalMarks", quiz.Total_Marks);
            command.Parameters.AddWithValue("@AdminId", quiz.Admin_ID);
            return Convert.ToInt32(await command.ExecuteScalarAsync());
        }

        public static async Task<int> ExecuteUpdateQuiz(MySqlConnection connection, Quiz quiz)
        {
            using var command = new MySqlCommand(GetQuery("UpdateQuiz"), connection);
            command.Parameters.AddWithValue("@QuizID", quiz.Quiz_ID);
            command.Parameters.AddWithValue("@QuizTitle", quiz.Title);
            command.Parameters.AddWithValue("@CreationDate", quiz.Creation_Date);
            command.Parameters.AddWithValue("@Duration", quiz.Duration);
            command.Parameters.AddWithValue("@NoOfAttempts", quiz.No_of_Attempts);
            command.Parameters.AddWithValue("@TotalMarks", quiz.Total_Marks);
            command.Parameters.AddWithValue("@IsPublished", quiz.is_published);
            return await command.ExecuteNonQueryAsync();
        }

        public static async Task<int> ExecuteUpdateQuizPublishStatus(MySqlConnection connection, int quizId, bool isPublished)
        {
            using var command = new MySqlCommand(GetQuery("UpdateQuizPublishStatus"), connection);
            command.Parameters.AddWithValue("@QuizID", quizId);
            command.Parameters.AddWithValue("@IsPublished", isPublished);
            return await command.ExecuteNonQueryAsync();
        }

        public static async Task<int> ExecuteDeleteQuiz(MySqlConnection connection, int quizId)
        {
            using var command = new MySqlCommand(GetQuery("DeleteQuiz"), connection);
            command.Parameters.AddWithValue("@QuizID", quizId);
            return await command.ExecuteNonQueryAsync();
        }

        public static async Task<List<Quiz>> ExecuteGetQuizzes(MySqlConnection connection)
        {
            var quizzes = new List<Quiz>();
            using var command = new MySqlCommand(GetQuery("GetQuizzes"), connection);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                quizzes.Add(new Quiz
                {
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Title = reader.IsDBNull(reader.GetOrdinal("Title")) ? string.Empty : reader.GetString("Title"),
                    Creation_Date = reader.GetDateTime("Creation_Date"),
                    Duration = reader.GetInt32("Duration"),
                    No_of_Attempts = reader.GetInt32("No_of_Attempts"),
                    Total_Marks = reader.GetInt32("Total_Marks"),
                    is_published = reader.GetBoolean("is_published")
                });
            }
            return quizzes;
        }

        public static async Task<Quiz> ExecuteGetQuizById(MySqlConnection connection, int quizId)
        {
            using var command = new MySqlCommand(GetQuery("GetQuizById"), connection);
            command.Parameters.AddWithValue("@QuizID", quizId);
            using var reader = await command.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new Quiz
                {
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Title = reader.GetString("Title"),
                    Creation_Date = reader.GetDateTime("Creation_Date"),
                    Duration = reader.GetInt32("Duration"),
                    No_of_Attempts = reader.GetInt32("No_of_Attempts"),
                    Total_Marks = reader.GetInt32("Total_Marks"),
                    is_published = reader.GetBoolean("is_published")
                };
            }
            return null;
        }

        public static async Task<Quiz> ExecuteGetActiveQuiz(MySqlConnection connection, DateTime currentTime)
        {
            using var command = new MySqlCommand(GetQuery("GetActiveQuiz"), connection);
            command.Parameters.AddWithValue("@CurrentTime", currentTime);
            Console.WriteLine($"Executing GetActiveQuiz with CurrentTime: {currentTime}");
            using var reader = await command.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new Quiz
                {
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Title = reader.GetString("Title"),
                    Creation_Date = reader.GetDateTime("Creation_Date"),
                     Duration = reader.GetInt32("Duration"),
                    No_of_Attempts = reader.GetInt32("No_of_Attempts"),
                    Total_Marks = reader.GetInt32("Total_Marks"),
                    is_published = reader.GetBoolean("is_published")
                };
            }
            Console.WriteLine("No active quiz found.");
            return null;
        }

        public static async Task<List<Quiz>> ExecuteGetQuizzesByAdmin(MySqlConnection connection, int adminId)
        {
            var quizzes = new List<Quiz>();
            using var command = new MySqlCommand(GetQuery("GetQuizzesByAdmin"), connection);
            command.Parameters.AddWithValue("@AdminId", adminId);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                quizzes.Add(new Quiz
                {
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Title = reader.IsDBNull(reader.GetOrdinal("Title")) ? string.Empty : reader.GetString("Title"),
                    Creation_Date = reader.GetDateTime("Creation_Date"),
                    Duration = reader.GetInt32("Duration"),
                    No_of_Attempts = reader.GetInt32("No_of_Attempts"),
                    Total_Marks = reader.GetInt32("Total_Marks"),
                    is_published = reader.GetBoolean("is_published"),
                    Admin_ID = reader.GetInt32("Admin_ID")
                });
            }
            return quizzes;
        }

        // Question CRUD Methods
        public static async Task<int> ExecuteInsertQuestion(MySqlConnection connection, Question question)
        {
            using var command = new MySqlCommand(GetQuery("InsertQuestion"), connection);
            command.Parameters.AddWithValue("@QuizID", question.Quiz_ID);
            command.Parameters.AddWithValue("@Type", question.Type);
            command.Parameters.AddWithValue("@Statement", question.Statement);
            command.Parameters.AddWithValue("@CorrectAnswer", question.Correct_Answer);
            command.Parameters.AddWithValue("@Marks", question.Marks);
            return Convert.ToInt32(await command.ExecuteScalarAsync());
        }

        public static async Task<int> ExecuteUpdateQuestion(MySqlConnection connection, Question question)
        {
            using var command = new MySqlCommand(GetQuery("UpdateQuestion"), connection);
            command.Parameters.AddWithValue("@QuestionID", question.Question_ID);
            command.Parameters.AddWithValue("@QuizID", question.Quiz_ID);
            command.Parameters.AddWithValue("@Type", question.Type);
            command.Parameters.AddWithValue("@Statement", question.Statement);
            command.Parameters.AddWithValue("@CorrectAnswer", question.Correct_Answer);
            command.Parameters.AddWithValue("@Marks", question.Marks);
            return await command.ExecuteNonQueryAsync();
        }

        public static async Task<int> ExecuteDeleteQuestion(MySqlConnection connection, int questionId)
        {
            using var command = new MySqlCommand(GetQuery("DeleteQuestion"), connection);
            command.Parameters.AddWithValue("@QuestionID", questionId);
            return await command.ExecuteNonQueryAsync();
        }

        public static async Task<List<object>> ExecuteGetQuestions(MySqlConnection connection)
        {
            var questions = new List<object>();
            using var command = new MySqlCommand(GetQuery("GetQuestions"), connection);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                questions.Add(new
                {
                    Question_ID = reader.GetInt32("Question_ID"),
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Type = reader.GetString("Type"),
                    Statement = reader.GetString("Statement"),
                    Correct_Answer = reader.IsDBNull(reader.GetOrdinal("Correct_Answer")) ? 0 : reader.GetInt32("Correct_Answer"),
                    Marks = reader.GetInt32("Marks")
                });
            }
            return questions;
        }

        public static async Task<List<object>> ExecuteGetQuestionsByQuiz(MySqlConnection connection, int quizId)
        {
            var questions = new List<object>();
            using var command = new MySqlCommand(GetQuery("GetQuestionsByQuiz"), connection);
            command.Parameters.AddWithValue("@QuizID", quizId);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                questions.Add(new
                {
                    Question_ID = reader.GetInt32("Question_ID"),
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Type = reader.GetString("Type"),
                    Statement = reader.GetString("Statement"),
                    Correct_Answer = reader.IsDBNull(reader.GetOrdinal("Correct_Answer")) ? 0 : reader.GetInt32("Correct_Answer"),
                    Marks = reader.GetInt32("Marks"),
                    Option_ID = reader.IsDBNull(reader.GetOrdinal("Option_ID")) ? (int?)null : reader.GetInt32("Option_ID"),
                    Option_Text = reader.IsDBNull(reader.GetOrdinal("Option_Text")) ? null : reader.GetString("Option_Text")
                });
            }
            return questions;
        }

        public static async Task<object> ExecuteGetQuestionById(MySqlConnection connection, int questionId)
        {
            using var command = new MySqlCommand(GetQuery("GetQuestionById"), connection);
            command.Parameters.AddWithValue("@QuestionID", questionId);
            using var reader = await command.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new
                {
                    Question_ID = reader.GetInt32("Question_ID"),
                    Quiz_ID = reader.GetInt32("Quiz_ID"),
                    Type = reader.GetString("Type"),
                    Statement = reader.GetString("Statement"),
                    Correct_Answer = reader.IsDBNull(reader.GetOrdinal("Correct_Answer")) ? 0 : reader.GetInt32("Correct_Answer"),
                    Marks = reader.GetInt32("Marks")
                };
            }
            return null;
        }

        // Option CRUD Methods
        public static async Task<int> ExecuteInsertOption(MySqlConnection connection, Options option) // Updated to Options class
        {
            using var command = new MySqlCommand(GetQuery("InsertOption"), connection);
            command.Parameters.AddWithValue("@QuestionID", option.Question_ID);
            command.Parameters.AddWithValue("@OptionText", option.Option_Text);
            await command.ExecuteNonQueryAsync();
            command.CommandText = "SELECT LAST_INSERT_ID();";
            return Convert.ToInt32(await command.ExecuteScalarAsync());
        }

        public static async Task<int> ExecuteDeleteOptionsByQuestion(MySqlConnection connection, int questionId)
        {
            using var command = new MySqlCommand(GetQuery("DeleteOptionsByQuestion"), connection);
            command.Parameters.AddWithValue("@QuestionID", questionId);
            return await command.ExecuteNonQueryAsync();
        }

        public static async Task<int> ExecuteUpdateQuestionCorrectAnswer(MySqlConnection connection, int questionId, int correctOptionId)
        {
            using var command = new MySqlCommand("UPDATE question SET Correct_Answer = @CorrectOptionId WHERE Question_ID = @QuestionId;", connection);
            command.Parameters.AddWithValue("@CorrectOptionId", correctOptionId);
            command.Parameters.AddWithValue("@QuestionId", questionId);
            return await command.ExecuteNonQueryAsync();
        }

        public static bool VerifyPassword(string password, string hash)
        {
            using (var sha256 = SHA256.Create())
            {
                var bytes = Encoding.UTF8.GetBytes(password);
                var hashBytes = sha256.ComputeHash(bytes);
                var hashString = Convert.ToBase64String(hashBytes);
                return hashString == hash;
            }
        }

    }
}
