using Common;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading;
using System.Web;
using System.Web.Http.Filters;

namespace AM_AlmostHit.Filters
{
    public class ExceptionHandlerAttribute : ExceptionFilterAttribute
    {
        #region Const
        public static string NOT_IMPLEMENTSD_EXCEPTION = "פונקציה לא מוגדרת";
        public static string GENERAL_EXCEPTION = "שגיאה כללית";
        public static string NOT_FOUND_EXCEPTION = "נתון לא קיים";
        #endregion


        public override void OnException(HttpActionExecutedContext context)
        {
            //if(context.Exception is NotImplementedException)
            //{
            //    context.Response = CreateResponseMessage(context.Exception, HttpStatusCode.NotImplemented, NOT_IMPLEMENTSD_EXCEPTION);
            //}
            //if (context.Exception is IndexOutOfRangeException ||
            //    context.Exception is NullReferenceException)
            //{
            //    context.Response = CreateResponseMessage(context.Exception, HttpStatusCode.InternalServerError, GENERAL_EXCEPTION);
            //}
            //if(context.Exception is KeyNotFoundException)
            //{
            //    context.Response = CreateResponseMessage(context.Exception, HttpStatusCode.NotFound, NOT_FOUND_EXCEPTION);
            //}



        }




        private HttpResponseMessage CreateResponseMessage(Exception ex, HttpStatusCode statusCode,  string errorMessage = "")
        {
            HttpResponseMessage responseMessage = new HttpResponseMessage(statusCode)
            {
                Content = new StringContent(!string.IsNullOrEmpty(errorMessage) ? errorMessage : ex.Message)
            };
            return responseMessage;
        }
    }
}