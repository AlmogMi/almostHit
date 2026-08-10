using Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Data;
using Models;
using BL;
using Newtonsoft.Json.Linq;


namespace AM_AlmostHit.Controllers.Emploeyees
{
    public class EmployeeController : ApiController
    {

        public DataTable GetEmployees() => EmployeeManager.GetEmployees();
    }
}