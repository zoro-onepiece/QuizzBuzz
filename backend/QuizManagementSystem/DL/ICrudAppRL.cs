using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;

namespace ASP.NETCOREWEBAPICRUD.RepositoryLayer
{
    public interface ICrudAppRL
    {

        Task<AddInformationResponse> AddInformation(AddInformationRequest request);
        public  Task<LoginResponse> Login(LoginRequest request);

    }
}