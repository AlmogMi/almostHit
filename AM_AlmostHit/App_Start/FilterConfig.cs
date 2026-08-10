using AM_AlmostHit.Filters;
using Models;
using System.Web;
using System.Web.Http;

namespace AM_AlmostHit
{
    public class FilterConfig
    {

        public static void Register(HttpConfiguration config)
        {
            config.Filters.Add(new RoleAuthorizationAttribute(Enums.Role.AppUser));
            config.Filters.Add(new ExceptionHandlerAttribute());
        }
    }
}
