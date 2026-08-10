using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Models
{
    public class FixAction
    {

   

        public int  ACTID { get; set; }

        public string IncidentID { get; set; }

        public string EmpId { get; set; }

        public string FixActTODO { get; set; }

        public string FixActEmpRemarks { get; set; }

        public  DateTime FinishDate { get; set; }
        public DateTime DeadLine { get; set; }

        
        public string Status { get; set; }

    }
}
