using System;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Result
    {
        public string regNumber { get; set; }
        public int Quiz_ID { get; set; }
        public DateTime Result_Date { get; set; }
        public int Obtained_Marks { get; set; }
        public int attempt_number { get; set; }
        public DateTime start_time { get; set; }
        public DateTime submit_time { get; set; }
    }
} 