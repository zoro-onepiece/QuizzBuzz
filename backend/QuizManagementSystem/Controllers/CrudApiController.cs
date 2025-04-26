using System.Threading.Tasks;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.ServiceLayer;
using Microsoft.AspNetCore.Http;
using Newtonsoft.Json;
using Microsoft.AspNetCore.Mvc;

namespace ASP.NETCOREWEBAPICRUD.Controllers
{
    [Route("api/[controller]")]
    [ApiController]




    public class CrudApiController : ControllerBase
    {

        public readonly ICrudAppSL _crudAppSL;
        public readonly ILogger<CrudApiController> _logger;
        public CrudApiController(ICrudAppSL crudAppSL, ILogger<CrudApiController> logger)
        {
            _crudAppSL = crudAppSL;
            _logger = logger;
        }



        [HttpPost]
        public async Task<IActionResult> AddInformation(AddInformationRequest request)
        {
            AddInformationResponse response = new AddInformationResponse();
            _logger.LogInformation("Add information api calling in controller {@Request}", request);

            try

            {
                response = await _crudAppSL.AddInformation(request);
                if (!response.IsSuccess)
                {
                    return BadRequest(new { response.IsSuccess, response.Message });
                }

            }
            catch (Exception ex)
            {
                response.IsSuccess = false;
                response.Message = ex.Message;
                _logger.LogError($"Addinformation error occured :Message {ex.Message}");
                return BadRequest(new { response.IsSuccess, response.Message });

            }
            return Ok(new { response.IsSuccess, response.Message });
        }




        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            LoginResponse response = new LoginResponse();
            try
            {
                response = await _crudAppSL.Login(request);
                if (!response.IsSuccess)
                {
                    return BadRequest(new { response.IsSuccess, response.Message });
                }
            }
            catch (Exception ex)
            {
                response.IsSuccess = false;
                response.Message = ex.Message;
                _logger.LogError($"Login error: {ex.Message}");
                return BadRequest(new { response.IsSuccess, response.Message });
            }
            return Ok(new { response.IsSuccess, response.Message });
        }

















    }









}
    
