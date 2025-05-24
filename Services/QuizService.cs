using QuizSystem.Repositories;
using QuizSystem.DTOs;

namespace QuizSystem.Services
{
    public class QuizService : IQuizService
    {
        private readonly IQuizRepository _quizRepository;

        public QuizService(IQuizRepository quizRepository)
        {
            _quizRepository = quizRepository;
        }

        public async Task<IEnumerable<QuizDTO>> GetQuizzesByTeacherId(int teacherId)
        {
            return await _quizRepository.GetByTeacherId(teacherId);
        }
    }
} 