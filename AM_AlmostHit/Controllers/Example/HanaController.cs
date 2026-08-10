//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Net;
//using System.Net.Http;
//using System.Web.Http;

//namespace AM_AlmostHit.Controllers.Example
//{
//    /// <summary>
//    /// 
//    /// This is 
//    /// 
//    /// </summary>

//    public class HanaController : ApiController
//    {
//        // GET: api/Hana
//        public IEnumerable<string> Get()
//        {
//            var res = BL.ExampleManager.GetHanaData();
//            return new string[] { res };
//        }

//        // GET: api/Hana/5
//        public string Get(int id)
//        {
//            return BL.ExampleManager.GetHanaData(); 
//        }

//        // POST: api/Hana
//        public void Post([FromBody]string value)
//        {
//        }

//        // PUT: api/Hana/5
//        public void Put(int id, [FromBody]string value)
//        {
//        }

//        // DELETE: api/Hana/5
//        public void Delete(int id)
//        {
//        }
//    }
//}
