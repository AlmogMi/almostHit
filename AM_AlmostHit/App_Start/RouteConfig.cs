using System.Net.Http;
using System.Web.Http.Routing;
using System.Web.Http;


namespace AM_AlmostHit
{
    public class RouteConfig
    {

        public static void Register(HttpConfiguration config)
        {

            config.Routes.MapHttpRoute("DefaultApi", "{controller}/{id}", new { id = RouteParameter.Optional }, new { id = @"\d+" });
            //config.Routes.MapHttpRoute("DefaultApiWithGuid", "{controller}/{guid}", new { guid = @"[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}" });
            config.Routes.MapHttpRoute("DefaultApiWithAction", "{controller}/{action}");
            config.Routes.MapHttpRoute("DefaultApiGet", "{controller}", new { action = "Get" }, new { httpMethod = new HttpMethodConstraint(HttpMethod.Get) });
            config.Routes.MapHttpRoute("DefaultApiPost", "{controller}", new { action = "Post" }, new { httpMethod = new HttpMethodConstraint(HttpMethod.Post) });

        }
    }
}
