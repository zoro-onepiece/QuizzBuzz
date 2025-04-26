using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;

namespace ASP.NETCOREWEBAPICRUD.ServiceLayer
{
    public interface ICrudAppSL
    {

        public   Task<AddInformationResponse> AddInformation(AddInformationRequest request);

        public  Task<LoginResponse> Login(LoginRequest request);
    }
}
