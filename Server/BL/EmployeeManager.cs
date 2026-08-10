using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using System.Data;
using Models;

namespace BL
{
    public static class EmployeeManager
    {
        public static DataTable GetEmployees() => AM_AllmostHit_DAL.GetEmployees();
    }
}
