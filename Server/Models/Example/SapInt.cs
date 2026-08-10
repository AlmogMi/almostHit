using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Models.Example
{
    public class SapInt
    {
        public int Id { set; get; }
        public DateTime Date { get; set; }
        public DateTime LastUpdate { get; set; }
        public string InterfaceGroup { get; set; }
        public string InterfaceName { get; set; }
        public string InterfaceDesc { get; set; }
        public Enums.InterfaceDirection InterfaceDirection { get; set; }
        public int Completed { get; set; }
        public int InProgress { get; set; }
        public int Delayed { get; set; }
        public int Failed { get; set; }
        public int FailedNotTreated { get; set; }
        public string InterfaceResponsible { get; set; }
        public string CategoryResponsible { get; set; }
        public string OtherProp1 { get; set; }
        public string OtherProp2 { get; set; }
        public string OtherProp3 { get; set; }
        public string OtherProp4 { get; set; }
        public string OtherProp5 { get; set; }
        public string OtherProp6 { get; set; }

        public SapInt() { }

        public SapInt(DataRow dr) {

            this.Id = dr.Field<int>("ID");
            this.Date = dr.Field<DateTime>("CREATE_DATE");
            this.LastUpdate = dr.Field<DateTime>("UPDATE_DATE");

            this.InterfaceGroup = dr.Field<string>("INTERFACE_GROUP");
            this.InterfaceName = dr.Field<string>("INTERFACE_NAME");
            this.InterfaceDesc = dr.Field<string>("INTERFACE_DESC");
            this.InterfaceDirection = dr.Field<Enums.InterfaceDirection>("INTERFACE_DIRECTION");
            this.Completed = dr.Field<int>("COMPLETED");
            this.InProgress = dr.Field<int>("IN_PROGRESS");
            this.Delayed = dr.Field<int>("DELAYED");
            this.Failed = dr.Field<int>("FAILED_C");
            this.FailedNotTreated = dr.Field<int>("FAILED_NOT_TREATED");

            this.InterfaceResponsible = dr.Field<string>("INTERFACE_RESPONSIBLE");
            this.CategoryResponsible = dr.Field<string>("CATEGORY_RESPONSIBLE");


            this.OtherProp1 = dr.Field<string>("OTHER_PROP_1");
            this.OtherProp2 = dr.Field<string>("OTHER_PROP_2");
            this.OtherProp3 = dr.Field<string>("OTHER_PROP_3");
            this.OtherProp4 = dr.Field<string>("OTHER_PROP_4");
            this.OtherProp5 = dr.Field<string>("OTHER_PROP_5");
            this.OtherProp6 = dr.Field<string>("OTHER_PROP_6");
        }
    }
}
