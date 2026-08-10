using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace AM_AlmostHit.Controllers.Core
{
    [RoutePrefix("UserImage")]

    public class UserImageController : ApiController
    {
        [AllowAnonymous]
        public string Get()
        {
            return BL.CoreManager.GetPicture();

        }
        //[Route("{empNo}")]
        //public string Get([FromUri]string empNo)
        //{

        //    return BL.CoreManager.GetPicture("" + empNo);
        //}

    }
}

