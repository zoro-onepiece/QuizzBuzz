using System;
using System.Security.Cryptography;
using System.Text;
using BCrypt.Net;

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

        public static string GeneratePasswordHash(string password)
        {
            using (var sha256 = SHA256.Create())
            {
                var bytes = Encoding.UTF8.GetBytes(password);
                var hash = sha256.ComputeHash(bytes);
                return Convert.ToBase64String(hash);
            }
        }

        public static bool VerifyPassword(string password, string hash)
        {
            return BCrypt.Net.BCrypt.Verify(password, hash);
        }

        public static string GenerateResetToken()
        {
            return Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
        }

        public static DateTime GenerateResetTokenExpiry()
        {
            return DateTime.UtcNow.AddMinutes(5); // 5 minutes expiry, as used in real-world sites
        }
    }
} 