using QuizSystem.DTOs;
using QuizSystem.Data;
using Microsoft.EntityFrameworkCore;

namespace QuizSystem.Repositories
{
    public class QuizRepository : IQuizRepository
    {
        private readonly ApplicationDbContext _context;

        public QuizRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<QuizDTO>> GetByTeacherId(int teacherId)
        {
            return await _context.Quizzes
                .Where(q => q.TeacherId == teacherId)
                .Select(q => new QuizDTO
                {
                    Id = q.Id,
                    Title = q.Title,
                    Description = q.Description,
                    IsPublished = q.IsPublished
                })
                .ToListAsync();
        }
    }
} 