using System.ComponentModel.DataAnnotations;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Question
    {
        public int Question_ID { get; set; }
        public int Quiz_ID { get; set; }
        [Required]
        public string Type { get; set; } = string.Empty;
        [Required]
        public string Statement { get; set; } = string.Empty;
        public List<Options> Options { get; set; } = new List<Options>();
        public int Correct_Answer { get; set; }
        public int Marks { get; set; }
    }
}
