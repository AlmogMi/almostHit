using DPAPIEncryption;
using Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using System.Web.Http.Controllers;

namespace AM_AlmostHit.Filters
{
    [AttributeUsage(AttributeTargets.All)]
    public class RoleAuthorizationAttribute : AuthorizeAttribute
    {
        public RoleAuthorizationAttribute(Enums.Role role): base()
        {
            switch (role)
            {
                case Enums.Role.AppUser:
                default:
                    SetDefaultRoles(); 
                    break;
                //case Enums.Role.Admins:
                //    SetAdminRoles();
                //    break;
            }
        }

        protected override void HandleUnauthorizedRequest(HttpActionContext actionContext)
        {
            base.HandleUnauthorizedRequest(actionContext);
            // to avoid windows security pop up
            if (!IsAuthorized(actionContext))
            {
                actionContext.Response = new HttpResponseMessage(HttpStatusCode.Forbidden);
                return;
            }
        }

        private void SetDefaultRoles()
        {
            /// TODO:
            /// set active directory group as role. for example:
            /// 
            /// from web.config:
            this.Roles = ConfigurationManager.AppSettings["ADAuthorizationGroup"];
            /// from registry:
            /// this.Roles = DPAPI.Decrypt(Common.Utilities.GetKeyValueFromRegistry($"SOFTWARE\\IAIApplications\\{Common.Utilities.GetAppName()}", "ADAuthorizationGroup"));
            ///
            /// or restrict by domain users. for example:
            /// this.Users = BL.CoreManager.GetAuthorizedUsers();
            /// 
        }

        private void SetAdminRoles()
        {
            /// TODO:
            /// set admin roles
            this.Roles = ConfigurationManager.AppSettings["ADAdminGroup"];
        }

    }




}