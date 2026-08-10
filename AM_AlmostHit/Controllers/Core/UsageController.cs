using Common;
using Core.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace AM_AlmostHit.Controllers.Core
{
    public class UsageController : ApiController
    {
        public void Post()
        {
            string userIdentity = Common.Utilities.GetCurrentUser();
            UserDetails userDetails = BL.CoreManager.GetUserDetails(userIdentity);
            BL.CoreManager.InsertUsageLog(userDetails.NumberID, userDetails.UserID);
        }
    }
}
