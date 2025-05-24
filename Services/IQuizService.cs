using QuizSystem.DTOs;

namespace QuizSystem.Services
{
    public interface IQuizService
    {
        Task<IEnumerable<QuizDTO>> GetQuizzesByTeacherId(int teacherId);
    }
} 