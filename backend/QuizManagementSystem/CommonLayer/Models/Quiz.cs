using System.ComponentModel.DataAnnotations;

namespace QuizManagementSystem.CommonLayer.Models
{
    public class Quiz
    {
        public int Quiz_ID { get; set; }
        //[Required]
        public string Title { get; set; }
        public DateTime Creation_Date { get; set; }
        public DateTime Start_Time { get; set; }
        public DateTime End_Time { get; set; }
        public int No_of_Attempts { get; set; }
        
        public int Total_Marks { get; set; }
        public bool is_published { get; set; }

    }
}
