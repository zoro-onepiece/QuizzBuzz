using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Reflection.Metadata.Ecma335;
using System.Threading.Tasks;


namespace ASP.NETCOREWEBAPICRUD.Common_Utility
{
    public class SqlQueries
    {
        
   
        public static IConfiguration _configuration = new ConfigurationBuilder()
    .AddXmlFile("Common_Utility/SqlQueries.xml", optional: false, reloadOnChange: true)
    .Build();
        static SqlQueries()
        {
            if (_configuration.GetChildren().Any())
            {
                Console.WriteLine("Configuration loaded successfully.");
                foreach (var key in _configuration.AsEnumerable())
                {
                    Console.WriteLine($"Key: {key.Key}, Value: {key.Value}");
                }
            }
            else
            {
                Console.WriteLine("Configuration failed to load.");
            }
        }



        public static string AddInformation
        {
            get
            {
                var query = _configuration["AddInformation"];
                // Add logging or debugging here to check the value
                Console.WriteLine($"AddInformation query: {query}");
                return query;
            }
        }


    }
}
