using ASP.NETCOREWEBAPICRUD.RepositoryLayer;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;
using ASP.NETCOREWEBAPICRUD.CommonLayer.Models;
using ASP.NETCOREWEBAPICRUD.Common_Utility;
using System.Text.RegularExpressions;





namespace ASP.NETCOREWEBAPICRUD.ServiceLayer


{
    public class CrudAppSL : ICrudAppSL
    {
        public ICrudAppRL _crudAppRL;

        public readonly ILogger<CrudAppSL> _logger;
        public CrudAppSL(ICrudAppRL crudAppRL, ILogger<CrudAppSL> logger)
        {
            _crudAppRL = crudAppRL;
            _logger = logger;
        }

        public async Task<AddInformationResponse> AddInformation(AddInformationRequest request)
        {
            //check kar lena

            AddInformationResponse response = new AddInformationResponse();

            _logger.LogInformation("Calling from service layer");
            return await _crudAppRL.AddInformation(request);
        }

        public async Task<LoginResponse> Login(LoginRequest request)
        {
            _logger.LogInformation("Calling from service layer");
            return await _crudAppRL.Login(request);
        }}}
