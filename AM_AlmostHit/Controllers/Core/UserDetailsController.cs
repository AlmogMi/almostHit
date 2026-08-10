using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using Models;
using System.Security.Claims;
//using WebTemplateJs.Providers;
//using Common;
using System.Diagnostics;
using System.Web.Http;
using System.Threading;
using Core.Models;

namespace AM_AlmostHit.Controllers.Core
{
    [RoutePrefix("UserDetails")]
    public class UserDetailsController : ApiController
    {
        [HttpGet]
        [AllowAnonymous]
        public UserDetails Get()
        {
            string userIdentity = Common.Utilities.GetCurrentUser();
            Enums.Role userRole = BL.CoreManager.GetUserRole(userIdentity);
            UserDetails currentUserDet = BL.CoreManager.GetUserDetails(userIdentity, userRole);

            return currentUserDet;
        }  
           
    }
}