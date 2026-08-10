using Models;
using Models.Example;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using AM_AlmostHit.Filters;

namespace AM_AlmostHit.Controllers.Example
{
    public class SapIntController : ApiController
    {
        // GET: api/SapInt?interfaceGroup=SomeGroup&interfaceResponsible=SomeResponsible
        public IEnumerable<SapInt> Get(string interfaceGroup = "", string interfaceResponsible = "", Enums.InterfaceDirection interfaceDirection = Enums.InterfaceDirection.NONE, string categoryResponsible = "", int top = -1)
        {
            return BL.ExampleManager.GetSapInts(interfaceGroup, interfaceResponsible, interfaceDirection, categoryResponsible, top);
        }

        // GET: api/SapInt/5
        public SapInt Get([FromUri]int id)
        {
            return BL.ExampleManager.GetSapInt(id);

        }

        // POST: api/SapInt
        public void Post([FromBody]SapInt value)
        {
            BL.ExampleManager.InsertSapInt(value);
        }

        // PUT: api/SapInt/5
        public void Put(int id, [FromBody]SapInt value)
        {
            BL.ExampleManager.UpdateSapInt(id, value);
        }

        //[RoleAuthorization(Enums.Role.Admins)]
        // DELETE: api/SapInt/5
        public void Delete(int id)
        {
            BL.ExampleManager.DeleteSapInt(id);
        }
    }
}
