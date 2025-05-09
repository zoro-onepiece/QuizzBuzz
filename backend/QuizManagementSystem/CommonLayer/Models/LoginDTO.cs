namespace ASP.NETCOREWEBAPICRUD.CommonLayer.Models
{

}
public class LoginRequest
{
    public string Username { get; set; }
    public string Password { get; set; }
}

public class LoginResponse
{
    public bool IsSuccess { get; set; }
    public string Message { get; set; }
}
