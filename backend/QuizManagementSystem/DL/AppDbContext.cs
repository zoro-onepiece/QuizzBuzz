using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace ASP.NETCOREWEBAPICRUD.RepositoryLayer
{
   
        public class AppDbContext : DbContext
        {
            public DbSet<User> Users { get; set; }

            public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        }
    }
