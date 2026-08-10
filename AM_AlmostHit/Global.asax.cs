using AM_AlmostHit.App_Start;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Http;
using System.Web.Routing;

namespace AM_AlmostHit
{
    public class WebApiApplication : System.Web.HttpApplication
    {
        protected void Application_Start()
        {
            GlobalConfiguration.Configure(WebApiConfig.Register);
            GlobalConfiguration.Configure(RouteConfig.Register);
            GlobalConfiguration.Configure(FilterConfig.Register);
            GlobalConfiguration.Configure(ODataConfig.Register);

        }

        protected void Application_BeginRequest()
        {
            if (Request.HttpMethod == "OPTIONS")
            {
                Response.StatusCode = (int)HttpStatusCode.OK;
                Response.AppendHeader("Access-Control-Allow-Origin", Request.Headers.GetValues("Origin")[0]);
                Response.AddHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
                Response.AddHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH");
                Response.AppendHeader("Access-Control-Allow-Credentials", "true");
                Response.Flush();
                Response.SuppressContent = true;
                CompleteRequest();
            }

        }
    }
}
