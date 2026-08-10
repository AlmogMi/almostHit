using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL
{
    public enum SafetyIncidentStatus
    {
        NewIncident = 0,

        SafetyManager = 1,

        NeedInquiry = 2,

        Responsible = 3,

        FixAction = 4,

        Finished = 5
    }
}
