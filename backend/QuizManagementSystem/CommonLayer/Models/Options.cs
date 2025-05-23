using System.ComponentModel.DataAnnotations;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Options
    {
        public int Option_ID { get; set; }
        public int Question_ID { get; set; }
        [Required]
        public string Option_Text { get; set; } = string.Empty;
        public int Option_Number { get; set; } 
    }
}
