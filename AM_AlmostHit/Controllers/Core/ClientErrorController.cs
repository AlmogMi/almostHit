using Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace AM_AlmostHit.Controllers.Core
{
    public class ClientErrorController : ApiController
    {

        // POST: api/ClientError
        public void Post([FromBody]string errorMessage)
        {
        }
    }
}
