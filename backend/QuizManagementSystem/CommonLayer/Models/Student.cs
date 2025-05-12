using System.ComponentModel.DataAnnotations;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Student
    {
        [Key]
        [RegularExpression(@"^[2][0-2][0-5][0-9]-[A-Z]{1,4}-[0-2][0-9][0-9]$", ErrorMessage = "Registration Number must be in format YYYY-DEPT-XXX (e.g., 2025-CS-123), where YYYY is 2020-2025, DEPT is 1-4 uppercase letters, and XXX is 001-300.")]
    public string regNumber { get; set; }
        public string firstname { get; set; }
        public string username { get; set; }
        public string email { get; set; }

        public bool isRegistered { get; set; } = false;

    }
}
