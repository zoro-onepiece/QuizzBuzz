using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using ASP.NETCOREWEBAPICRUD.RepositoryLayer;
using Microsoft.EntityFrameworkCore;
using QuizManagementSystem.Common_Utility;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddLogging();
// Dependency Injection region from the tutorial
builder.Services.AddScoped<ICrudAppSL, CrudAppSL>();
builder.Services.AddScoped<ICrudAppRL, CrudAppRL>();
builder.Services.AddScoped<DatabaseHelper>();
// End region
builder.Services.AddLogging();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add DbContext before builder.Build()
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(builder.Configuration.GetConnectionString("MySqlDBString"),
        new MySqlServerVersion(new Version(8, 0, 40))));

var app = builder.Build();

// Configure the HTTP request pipeline.

// 1. Static Files should be early to serve your frontend assets
app.UseStaticFiles();

// 2. HTTPS Redirection
app.UseHttpsRedirection();

// 3. Routing (handled implicitly by MapControllers and MapFallbackToFile)
// UseRouting() is often explicitly called here in more complex scenarios,
// but MapControllers and MapFallbackToFile handle basic routing.

// 4. Authentication (if you had it, would go here)
// app.UseAuthentication(); // If you add authentication later, place it here

// 5. Authorization
// Move Authorization to after StaticFiles and Routing
app.UseAuthorization();


if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}


// 6. Endpoint Execution
// MapControllers for your API endpoints
app.MapControllers();

// Use MapFallbackToFile as the very last routing mechanism
// It will serve adminPanel.html if no other endpoint (like your API controllers) matches
//app.MapFallbackToFile("html/adminPanel.html");
//n


app.Run();