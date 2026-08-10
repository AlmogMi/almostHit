using DAL.Helpers;
using Oracle.ManagedDataAccess.Client;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL
{
    public static class ExampleDal
    {
        #region SapInt
        public static DataTable GetSapInts(string interfaceGroup, string interfaceResponsible, int interfaceDirection, string categoryResponsible, int top = -1)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pInterfaceGroup", interfaceGroup));
            spParams.Add(new OracleParameter("pInterfaceResponsible", interfaceResponsible));
            spParams.Add(new OracleParameter("pInterfaceDirection", interfaceDirection));
            spParams.Add(new OracleParameter("pCategoryResponsible", categoryResponsible));
            spParams.Add(new OracleParameter("pTop", top));

            OraDBHelper ora = OraDBHelper.Self();
            DataTable dt = ora.ExecuteStoredProcedureWithParams("TAPY.PKG_Template.GetSapInts", spParams, "cSapInts");

            return dt;
        }

        public static DataTable GetSapInt(int id)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pId", id));

            OraDBHelper ora = OraDBHelper.Self();
            DataTable dt = ora.ExecuteStoredProcedureWithParams("TAPY.PKG_Template.GetSapInt", spParams, "cSapInt");
            return dt;
        }

        public static DataTable InsertSapInt(string interfaceGroup, 
            string interfaceName,
            string interfaceDesc,
            int interfaceDirection,
            string interfaceResponsible,
            string categoryResponsible
            )
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pInterfaceGroup", interfaceGroup));
            spParams.Add(new OracleParameter("pInterfaceName", interfaceName));
            spParams.Add(new OracleParameter("pInterfaceDesc", interfaceDesc));
            spParams.Add(new OracleParameter("pInterfaceDirection", interfaceDirection));
            spParams.Add(new OracleParameter("pInterfaceResponsible", interfaceResponsible));
            spParams.Add(new OracleParameter("pCategoryResponsible", categoryResponsible));

            OraDBHelper ora = OraDBHelper.Self();
            DataTable dt = ora.ExecuteStoredProcedureWithParams("TAPY.PKG_Template.InsertSapInt", spParams, "cSapInt");
            return dt;

        }


        public static DataTable UpdateSapInt(int id, DateTime lastUpdate, int interfaceDirection, int completed, int inProgress, 
            int delayed, int failed, int failedNotTreated)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pId", id));
            spParams.Add(new OracleParameter("pLastUpdate", lastUpdate));
            spParams.Add(new OracleParameter("pInterfaceDirection", interfaceDirection));
            spParams.Add(new OracleParameter("pCompleted", completed));
            spParams.Add(new OracleParameter("pInProgress", inProgress));
            spParams.Add(new OracleParameter("pDelayed", delayed));
            spParams.Add(new OracleParameter("pFailed", failed));
            spParams.Add(new OracleParameter("pFailedNotTreated", failedNotTreated));

            OraDBHelper ora = OraDBHelper.Self();
            DataTable dt = ora.ExecuteStoredProcedureWithParams("TAPY.PKG_Template.UpdateSapInt", spParams, "cSapInt");
            return dt;
        }


        public static bool DeleteSapInt(int id)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pId", id));

            OraDBHelper ora = OraDBHelper.Self();
            ora.ExecuteStoredProcedureWithParams("TAPY.PKG_Template.DeleteSapInt", spParams);
            return true;
        }

        public static void SaveFile(string fileName, byte[] fileContentByteArray)
        {
            throw new NotImplementedException();
        }
        #endregion


        #region  Hana

        //public static DataTable GetHanaData()
        //{
        //    return HanaDBHelper.ExcecuteSqlString("SELECT TOP 200 * FROM \"_SYS_BIC\".\"CALCULATION_VIEW.NAME");
        //}

        #endregion
    }
}
