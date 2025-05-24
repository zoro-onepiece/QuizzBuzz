using Microsoft.AspNetCore.Mvc;
using QuizSystem.Services;
using QuizSystem.DTOs;

namespace QuizSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TeacherController : ControllerBase
    {
        private readonly IQuizService _quizService;

        public TeacherController(IQuizService quizService)
        {
            _quizService = quizService;
        }

        [HttpGet("{teacherId}/quizzes")]
        public async Task<ActionResult<IEnumerable<QuizDTO>>> GetQuizzesByTeacherId(int teacherId)
        {
            var quizzes = await _quizService.GetQuizzesByTeacherId(teacherId);
            return Ok(quizzes);
        }
    }
} 