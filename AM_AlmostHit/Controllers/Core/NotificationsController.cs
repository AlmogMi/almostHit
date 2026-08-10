using AM_AlmostHit.Filters;
using Core.Models;
using Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using static Models.Enums;

namespace AM_AlmostHit.Controllers.Core
{
    public class NotificationsController : ApiController
    {
        // GET: api/Notifications 
        public IEnumerable<Notification> Get()
        {
            return new List<Notification>();
            //return BL.CoreManager.GetNotifications();
        }

        // POST: api/Notifications
        public void Post([FromBody]Notification value)
        {
        }

        // PUT: api/Notifications/5
        public void Put(int id, [FromBody]Notification notification)
        {
            BL.CoreManager.UpdateNotificationAsRead(id);
        }
        
    }
}
