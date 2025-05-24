using QuizSystem.DTOs;

namespace QuizSystem.Repositories
{
    public interface IQuizRepository
    {
        Task<IEnumerable<QuizDTO>> GetByTeacherId(int teacherId);
    }
} 