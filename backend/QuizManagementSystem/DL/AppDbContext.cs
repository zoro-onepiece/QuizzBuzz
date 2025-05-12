using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using Microsoft.EntityFrameworkCore;
using QuizManagementSystem.CommonLayer.Models;

namespace ASP.NETCOREWEBAPICRUD.RepositoryLayer
{

    public class AppDbContext : DbContext
    {
        public DbSet<User> Users { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        //public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Question> Questions { get; set; }
        public DbSet<Quiz> Quizzes { get; set; }
        public DbSet<Student> Students { get; set; }
        // Added DbSet for Options table
        public DbSet<Options> Options { get; set; }




        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Question>()
                .HasMany(q => q.Options)
                .WithOne()
                .HasForeignKey(o => o.Question_ID);

            modelBuilder.Entity<Student>()
                .HasKey(s => s.regNumber);

            modelBuilder.Entity<Quiz>()
                .HasKey(q => q.Quiz_ID);

            modelBuilder.Entity<Quiz>()
                .Property(q => q.Quiz_ID)
                .ValueGeneratedOnAdd(); // Auto-increment
        }


    }
}
