using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Diagnostics;
using System.Security.Principal;
using Common;
using Models;

namespace Core.Models
{
    public class UserDetails
    {
        public string UserID { get; set; }
        public string UserDomain { get; set; }
        public string NumberID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Department { get; set; }
        public Enums.Role RoleId { get; set; }
        public Enums.Gender Gender { get; set; }
        public string Mobile { get; set; }
        public string Email { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string Country { get; set; }
        public string Zip { get; set; }
        public string UserPic { get; set; }
        


        public UserDetails()
        {
         
        }

    }

   

}
