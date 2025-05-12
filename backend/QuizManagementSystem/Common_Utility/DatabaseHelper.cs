using MySqlConnector;

namespace QuizManagementSystem.Common_Utility
{
    public class DatabaseHelper
    {
        private readonly IConfiguration _configuration;

        public DatabaseHelper(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task<MySqlConnection> GetConnectionAsync()
        {
            var connection = new MySqlConnection(_configuration.GetConnectionString("MySqlDBString"));
            await connection.OpenAsync();
            return connection;
        }

        public async Task ExecuteNonQueryAsync(MySqlConnection connection, string query, params MySqlParameter[] parameters)
        {
            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddRange(parameters);
            await command.ExecuteNonQueryAsync();
        }

        public async Task<object> ExecuteScalarAsync(MySqlConnection connection, string query, params MySqlParameter[] parameters)
        {
            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddRange(parameters);
            return await command.ExecuteScalarAsync();
        }

        public async Task<MySqlDataReader> ExecuteReaderAsync(MySqlConnection connection, string query, params MySqlParameter[] parameters)
        {
            var command = new MySqlCommand(query, connection);
            command.Parameters.AddRange(parameters);
            return await command.ExecuteReaderAsync();
        }

    }
}
