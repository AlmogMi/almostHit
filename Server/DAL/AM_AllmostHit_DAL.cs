using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;
using Models;
using Oracle.ManagedDataAccess;
using Oracle.ManagedDataAccess.Client;
using DAL.Helpers;

namespace DAL
{
    public static class AM_AllmostHit_DAL
    {
        private static readonly string ShemAndPkg = "PROD_MANG.EDDIE_ANGULAR";
        public static DataTable GetEmployees() =>
           OraDBHelper.Self().ExecuteStoredProcedure($"{ShemAndPkg}.getEmployees", "cur");
    }
}
