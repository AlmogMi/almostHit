using System;
using System.Collections.Generic;
using System.Data;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Models;

namespace Core.Models
{
    public class Notification
    {
        public int Id { set; get; }
        public string Title { get; set; }
        public string Body { get; set; }
        public string Url { get; set; }
        public DateTime ReceiveDateTime { get; set; }
        public Enums.NotificationType NotificationType { get; set; }
        public Boolean IsRead { get; set; }
        public string UserNumberId { get; set; }

        public Notification() { }

        public Notification(DataRow dr)
        {
            this.Id = dr.Field<int>("ID");
            this.Title = dr.Field<string>("TITLE");
            this.Body = dr.Field<string>("BODY");
            this.Url = dr.Field<string>("URL");
            this.ReceiveDateTime = dr.Field<DateTime>("RECEIVEDATETIME");
            this.NotificationType = dr.Field<Enums.NotificationType>("NOTIFICATIONTYPE");
            this.IsRead = Convert.ToBoolean(dr.Field<string>("ISREAD"));
            this.UserNumberId = dr.Field<string>("USERNUMBERID");
        }
    }
}
