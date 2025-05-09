using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using ASP.NETCOREWEBAPICRUD.RepositoryLayer;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddLogging();
// Dependency Injection region from the tutorial
builder.Services.AddScoped<ICrudAppSL, CrudAppSL>();
builder.Services.AddScoped<ICrudAppRL, CrudAppRL>();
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
app.UseAuthorization();
app.UseStaticFiles();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();


app.MapGet("/", () => Results.Redirect("/login.html"));



app.MapControllers();

app.Run();