using System.Threading.Tasks;
using ASP.NETCOREWEBAPICRUD.Common_Utility;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using Microsoft.Extensions.Configuration;
using MySqlConnector;
using QuizManagementSystem.Common_Utility;
using QuizManagementSystem.CommonLayer.Models;
using BCrypt.Net;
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

        public async Task<int> InsertStudent(Student student)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlConnector.MySqlCommand(@"INSERT INTO student (regNumber, First_Name, Last_Name, Username, password_hash, email) VALUES (@regNumber, @First_Name, @Last_Name, @Username, @password_hash, @email);", connection);
            command.Parameters.AddWithValue("@regNumber", student.regNumber);
            command.Parameters.AddWithValue("@First_Name", student.firstname);
            command.Parameters.AddWithValue("@Last_Name", student.lastname);
            command.Parameters.AddWithValue("@Username", student.username);
            command.Parameters.AddWithValue("@password_hash", student.password_hash);
            command.Parameters.AddWithValue("@email", student.email);
            return await command.ExecuteNonQueryAsync();
        }

        public async Task<int> InsertAdmin(Admin admin)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlConnector.MySqlCommand(@"INSERT INTO admin (First_Name, Last_Name, Username, Email, password_hash, is_active) VALUES (@First_Name, @Last_Name, @Username, @Email, @password_hash, @is_active); SELECT LAST_INSERT_ID();", connection);
            command.Parameters.AddWithValue("@First_Name", admin.First_Name);
            command.Parameters.AddWithValue("@Last_Name", admin.Last_Name);
            command.Parameters.AddWithValue("@Username", admin.Username);
            command.Parameters.AddWithValue("@Email", admin.Email);
            command.Parameters.AddWithValue("@password_hash", admin.password_hash);
            command.Parameters.AddWithValue("@is_active", admin.is_active);
            return Convert.ToInt32(await command.ExecuteScalarAsync());
        }

        public async Task<int> InsertCourse(Course course)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlConnector.MySqlCommand(@"INSERT INTO courses (Name, Course_Code, admin_id) VALUES (@Name, @Course_Code, @admin_id);", connection);
            command.Parameters.AddWithValue("@Name", course.Name);
            command.Parameters.AddWithValue("@Course_Code", course.Course_Code);
            command.Parameters.AddWithValue("@admin_id", course.admin_id);
            return await command.ExecuteNonQueryAsync();
        }

        public async Task<Admin> GetAdminByUsernameOrEmail(string usernameOrEmail)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlCommand("SELECT * FROM admin WHERE Username = @ue OR Email = @ue LIMIT 1;", connection);
            command.Parameters.AddWithValue("@ue", usernameOrEmail);
            using var reader = await command.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new Admin
                {
                    ID = reader.GetInt32("ID"),
                    First_Name = reader["First_Name"]?.ToString(),
                    Last_Name = reader["Last_Name"]?.ToString(),
                    Username = reader["Username"]?.ToString(),
                    Email = reader["Email"]?.ToString(),
                    password_hash = reader["password_hash"]?.ToString(),
                    reset_token = reader["reset_token"]?.ToString(),
                    reset_token_expiry = reader["reset_token_expiry"] as DateTime?,
                    is_active = reader.GetBoolean("is_active")
                };
            }
            return null;
        }

        public async Task<Student> GetStudentByUsernameOrEmail(string usernameOrEmail)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlCommand("SELECT * FROM student WHERE Username = @ue OR email = @ue LIMIT 1;", connection);
            command.Parameters.AddWithValue("@ue", usernameOrEmail);
            using var reader = await command.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new Student
                {
                  
                    regNumber = reader["regNumber"]?.ToString(),
                    firstname = reader["First_Name"]?.ToString(),
                    lastname = reader["Last_Name"]?.ToString(),
                    username = reader["Username"]?.ToString(),
                    email = reader["email"]?.ToString(),
                    password_hash = reader["password_hash"]?.ToString(),
                    // is_active = reader.GetBoolean("is_active"),
                    // isRegistered = reader["isRegistered"] != DBNull.Value && Convert.ToBoolean(reader["isRegistered"])
                };
            }
            return null;
        }

        public async Task<List<Admin>> GetAllAdmins()
        {
            var admins = new List<Admin>();
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlCommand("SELECT * FROM admin", connection);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                admins.Add(new Admin
                {
                    ID = reader.GetInt32("ID"),
                    First_Name = reader["First_Name"]?.ToString(),
                    Last_Name = reader["Last_Name"]?.ToString(),
                    Username = reader["Username"]?.ToString(),
                    Email = reader["Email"]?.ToString(),
                    password_hash = reader["password_hash"]?.ToString(),
                    reset_token = reader["reset_token"]?.ToString(),
                    reset_token_expiry = reader["reset_token_expiry"] as DateTime?,
                    is_active = reader.GetBoolean("is_active")
                });
            }
            return admins;
        }

        public async Task<List<Course>> GetAllCourses()
        {
            var courses = new List<Course>();
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlCommand("SELECT * FROM courses", connection);
            using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                courses.Add(new Course
                {
                    ID = reader.GetInt32("ID"),
                    Name = reader["Name"]?.ToString(),
                    Course_Code = reader["Course_Code"]?.ToString(),
                    admin_id = reader.GetInt32("admin_id")
                });
            }
            return courses;
        }

        public async Task<Admin> GetAdminById(int id)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            using var command = new MySqlCommand("SELECT * FROM admin WHERE ID = @id LIMIT 1", connection);
            command.Parameters.AddWithValue("@id", id);
            using var reader = await command.ExecuteReaderAsync();
            if (await reader.ReadAsync())
            {
                return new Admin
                {
                    ID = reader.GetInt32("ID"),
                    First_Name = reader["First_Name"]?.ToString(),
                    Last_Name = reader["Last_Name"]?.ToString(),
                    Username = reader["Username"]?.ToString(),
                    Email = reader["Email"]?.ToString(),
                    password_hash = reader["password_hash"]?.ToString(),
                    reset_token = reader["reset_token"]?.ToString(),
                    reset_token_expiry = reader["reset_token_expiry"] as DateTime?,
                    is_active = reader.GetBoolean("is_active")
                };
            }
            return null;
        }

        public async Task<List<Quiz>> GetQuizzesByAdmin(int adminId)
        {
            using var connection = await _dbHelper.GetConnectionAsync();
            return await SqlQueries.ExecuteGetQuizzesByAdmin(connection, adminId);
        }

        public string HashPassword(string password)
        {
            return BCrypt.Net.BCrypt.HashPassword(password);
        }
    }
}

