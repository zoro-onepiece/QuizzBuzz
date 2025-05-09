using System.Threading.Tasks;
using ASP.NETCOREWEBAPICRUD.Common_Utility;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using Microsoft.Extensions.Configuration;
using MySqlConnector;
namespace ASP.NETCOREWEBAPICRUD.RepositoryLayer
{
    public class CrudAppRL : ICrudAppRL
    {
        public readonly IConfiguration _configuration;
        public readonly MySqlConnection _mySqlConnection;
        public readonly ILogger<CrudAppRL> _logger;
        public CrudAppRL(IConfiguration configuration, ILogger<CrudAppRL> logger)
        {
            _configuration = configuration;
            _mySqlConnection = new MySqlConnection(_configuration["ConnectionStrings:MySqlDBString"]);
            _logger = logger;
        }

        public async Task<AddInformationResponse> AddInformation(AddInformationRequest request)
        {
            _logger.LogInformation("calling loginformation method from RL");
            AddInformationResponse response = new AddInformationResponse();
            response.IsSuccess = true;
            response.Message = "Data Inserted Successfully";
            try
            {

                if (_mySqlConnection.State != System.Data.ConnectionState.Open)
                {
                    await _mySqlConnection.OpenAsync();
                }

                using (MySqlCommand sqlCommand = new MySqlCommand(SqlQueries.AddInformation, _mySqlConnection))
                {
                    sqlCommand.CommandType = System.Data.CommandType.Text;
                    sqlCommand.CommandTimeout = 180;
                    sqlCommand.Parameters.AddWithValue("@UserName", request.UserName);
                    sqlCommand.Parameters.AddWithValue("@EmailId", request.EmailId);
                    sqlCommand.Parameters.AddWithValue("@MobileNumber", request.MobileNumber);
                    sqlCommand.Parameters.AddWithValue("@Gender", request.Gender);
                    sqlCommand.Parameters.AddWithValue("@Salary", request.Salary);
                    int Status = await sqlCommand.ExecuteNonQueryAsync();
                    if (Status <= 0)
                    {
                        response.IsSuccess = false;
                        response.Message = "Data Not Inserted";
                        _logger.LogError("error:query not exexuted");
                        return response;

                    }

                }
            }
            catch (Exception ex)
            {
                response.IsSuccess = false;
                response.Message = ex.Message;
                _logger.LogError($"Error occured at RL :{ex.Message}");
            }
            finally
            {

                await _mySqlConnection.CloseAsync();
                await _mySqlConnection.DisposeAsync();

            }
            return response;
        }


        public async Task<LoginResponse> Login(LoginRequest request)
        {
            var response = new LoginResponse();
            try
            {
                if (_mySqlConnection.State != System.Data.ConnectionState.Open)
                {
                    _logger.LogInformation("opening connection,curretly  in RL");
                    await _mySqlConnection.OpenAsync();
                }

                using (MySqlCommand sqlCommand = new MySqlCommand("SELECT COUNT(*) FROM studentdb.users WHERE Username = @Username AND Password = @Password", _mySqlConnection))
                {
                    sqlCommand.Parameters.AddWithValue("@Username", request.Username);
                    sqlCommand.Parameters.AddWithValue("@Password", request.Password); // Note: Password should be hashed in a real app
                    int count = Convert.ToInt32(await sqlCommand.ExecuteScalarAsync());
                    if (count > 0)
                    {
                        response.IsSuccess = true;
                        response.Message = "Login successful";
                        _logger.LogInformation("curretly  in RL");
                    }
                    else
                    {
                        response.IsSuccess = false;
                        response.Message = "Invalid username or password";
                        _logger.LogInformation("curretly  in RL,else ");
                    }
                }
            }
            catch (Exception ex)
            {
                response.IsSuccess = false;
                response.Message = ex.Message;
                _logger.LogError($"Error in Login: {ex.Message}");
            }
            finally
            {
                await _mySqlConnection.CloseAsync();
                await _mySqlConnection.DisposeAsync();
            }
            return response;
        }













    }


}

