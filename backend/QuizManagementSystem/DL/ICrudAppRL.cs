using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using QuizManagementSystem.CommonLayer.Models;

namespace ASP.NETCOREWEBAPICRUD.RepositoryLayer
{
    public interface ICrudAppRL
    {

        //Task<AddInformationResponse> AddInformation(AddInformationRequest request);
        //public Task<LoginResponse> Login(LoginRequest request);
        Task<int> InsertQuiz(Quiz quiz);
        Task<int> UpdateQuiz(Quiz quiz);
        Task<int> UpdateQuizPublishStatus(int quizId, bool isPublished);
        Task<int> DeleteQuiz(int quizId);
        Task<List<Quiz>> GetQuizzes();
        Task<Quiz> GetQuizById(int quizId);
        Task<Quiz> GetActiveQuiz(DateTime currentTime);

        Task<int> InsertQuestion(Question question);
        Task<int> UpdateQuestion(Question question);
        Task<int> DeleteQuestion(int questionId);
        Task<List<object>> GetQuestions();
        Task<List<object>> GetQuestionsByQuiz(int quizId);
        Task<object> GetQuestionById(int questionId);

        Task<int> InsertOption(Options option);
        Task<int> DeleteOptionsByQuestion(int questionId);

        Task<int> UpdateQuestionCorrectAnswer(int questionId, int correctOptionId);

        Task<int> InsertResult(Result result);

        Task<int> InsertStudent(Student student);
        Task<int> InsertAdmin(Admin admin);

        Task<int> InsertCourse(Course course);

        Task<Admin> GetAdminByUsernameOrEmail(string usernameOrEmail);
        Task<Student> GetStudentByUsernameOrEmail(string usernameOrEmail);

        Task<List<Admin>> GetAllAdmins();
        Task<List<Course>> GetAllCourses();
        Task<Admin> GetAdminById(int id);

        Task<List<Quiz>> GetQuizzesByAdmin(int adminId);

    }
}