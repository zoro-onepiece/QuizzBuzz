namespace QuizManagementSystem.CommonLayer.Models
{
  
        public class Question
        {
        public int Question_ID { get; set; }
        public int Quiz_ID { get; set; }
        public string Type { get; set; }
        public string Statement { get; set; }

        public List<Options> Options { get; set; } = new List<Options>();
        public string Correct_Answer { get; set; }
        public int Marks { get; set; }
    }
    
}
