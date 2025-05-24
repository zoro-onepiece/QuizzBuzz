using System;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Admin
    {
        public int ID { get; set; }
        public string First_Name { get; set; }
        public string Last_Name { get; set; }
        public string Username { get; set; }
        public string Email { get; set; }
        public string password_hash { get; set; }
        public string reset_token { get; set; }
        public DateTime? reset_token_expiry { get; set; }
        public bool is_active { get; set; }
    }
} 