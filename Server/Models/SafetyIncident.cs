using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Models
{
    public class SafetyIncident
    {
        public string IncidentID { get; set; }

        public string IncidentEmpFullName { get; set; }
    
        public string IncidentEmpID { get; set; }

        public DateTime IncidentDate { get; set; }

        public string IncidentPlace { get; set; }

        public string IncidentDesc { get; set; }
        public string isNeedInquiry { get; set; }
        public string IncidentStatus { get; set; }

        public string SafetyMngID { get; set; }

        public string SafetyMngFullName { get; set; }

        public string ResponsibleEmpID { get; set;}

        public string ResponsibleEmpFullName { get; set; }


    }
}
