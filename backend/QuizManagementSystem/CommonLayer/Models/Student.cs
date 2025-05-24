using System.ComponentModel.DataAnnotations;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Student
    {
        public int Student_ID { get; set; }
        [Required]
        [RegularExpression(@"^[2][0-2][0-5][0-9]-[A-Z]{1,4}-[0-2][0-9][0-9]$", ErrorMessage = "Registration Number must be in format YYYY-DEPT-XXX (e.g., 2025-CS-123), where YYYY is 2020-2025, DEPT is 1-4 uppercase letters, and XXX is 001-300.")]
        public string regNumber { get; set; } = string.Empty;
        [Required]
        public string firstname { get; set; } = string.Empty;
        [Required]
        public string username { get; set; } = string.Empty;
        [Required]
        [EmailAddress]
        public string email { get; set; } = string.Empty;
        public string lastname { get; set; } = string.Empty;
        public string password_hash { get; set; } = string.Empty;
        public bool is_active { get; set; }
        public bool isRegistered { get; set; } = false;
    }
}
