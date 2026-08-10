using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Http;
using System.Web.Http.OData.Builder;
using System.Web.Http.OData.Extensions;
using Models;


namespace AM_AlmostHit.App_Start
{
    public class ODataConfig
    {
        public static void Register(HttpConfiguration config)
        {
            ODataConventionModelBuilder builder = new ODataConventionModelBuilder();
            //builder.EntitySet<Notification>("Notifications");
            //builder.EntitySet<MMNMenu>("MMNMenus");
            //config.Routes.MapODataServiceRoute("odata", "odata", builder.GetEdmModel());
            
        }
    }
}