using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data;
using System.Data.Common;
using Oracle.ManagedDataAccess;
using Oracle.ManagedDataAccess.Client;
using System.Text;
using DAL.Helpers;

namespace DAL
{
    public static class CoreDal
    {
        #region Notifications

        public static DataTable GetNotifications(string userNumberId)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pUserNumberId", userNumberId));

            OraDBHelper ora = OraDBHelper.Self();
            DataTable dt = ora.ExecuteStoredProcedureWithParams("TAPY.PKG_Template.GetNotifications", spParams, "IO_CURSOR");

            return dt;
        }

        public static void UpdateNotificationAsRead(int id)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pId", id));
            spParams.Add(new OracleParameter("pIsRead", "True"));
            
            OraDBHelper ora = OraDBHelper.Self();
            List<OracleParameter> outputParams = ora.ExecuteStoredProcedureWithOutputParamters("TAPY.PKG_Template.UpdateNotificationAsRead", spParams);
         }
        #endregion
    }

}