using ASP.NETCOREWEBAPICRUD.RepositoryLayer;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;





namespace ASP.NETCOREWEBAPICRUD.CommonLayer.Models
{
    public class AddInformationRequest
    {
        [Required(ErrorMessage = "username can't be empty")]
        public string UserName { get; set; }
        [Required]
        [RegularExpression("^\\+\\d{1, 3}\\d{9}$", ErrorMessage = "Choose Valid format:mob")]
        public string MobileNumber { get; set; }
        [Required]
        [RegularExpression("^[a-zA-Z0-9_.±]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$",ErrorMessage ="email invalif format")]
        public string EmailId { get; set; }
        [Required]
        [RegularExpression("^(?:m|M|male|Male|f|F|female|Female)$",ErrorMessage = " invalid gender format")]
        public string Gender { get; set; }


        [Required]
        [Range(1,int.MaxValue,ErrorMessage ="invalid salary")]
        public int Salary { get; set; }


    }




    public class AddInformationResponse
    {
        public string Message { get; set; }
        public bool IsSuccess { get; set; }
        public int ID { get; set; }
    }

    public class AddInformation
    {
        public int Information_ID { get; set; }
        [Required]
        public string UserName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        [Required]
        [Phone]
        public string MobileNumber { get; set; } = string.Empty;
        [Required]
        [EmailAddress]
        public string EmailId { get; set; } = string.Empty;
        [Required]
        public string Gender { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
        public string State { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public string ZipCode { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public bool IsSuccess { get; set; }
    }
}
