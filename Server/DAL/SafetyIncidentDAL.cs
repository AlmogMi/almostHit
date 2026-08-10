using DAL.Helpers;
using Models;
using Oracle.ManagedDataAccess.Client;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Net.NetworkInformation;
using System.Text;
using System.Threading.Tasks;

namespace DAL
{
    public class SafetyIncidentDAL
    {
        private static readonly string ShemAndPkg = "PROD_MANG.EDDIE_ANGULAR.";

        private static OraDBHelper OracleDwarf = OraDBHelper.Self();

        public static DataTable GetSafetyIncidents()
        {
            return OracleDwarf.ExecuteStoredProcedure(ShemAndPkg + Common.Utilities.GetCurrentMethod(), "cur");
        }

        public static DataTable GetSafetyIncidentByID(int incidentID)
        {
           
            return OracleDwarf.ExecuteStoredProcedureWithParams(
                ShemAndPkg + Common.Utilities.GetCurrentMethod(),
               new List<OracleParameter> { new OracleParameter("IncidentID", incidentID)},
                "cur");
        }

        public static string OpenNewSafetyIncident(List<OracleParameter> spParams)
        {
            List<OracleParameter> outPramasList = OracleDwarf.ExecuteStoredProcedureWithOutputParamters(ShemAndPkg + Common.Utilities.GetCurrentMethod(), spParams);

            return outPramasList.FirstOrDefault().Value.ToString();
        }

       

        public static DataTable updateSafetyIncidentStatus(string IncidentID, string safetIncidentStatus)
        {
            List<OracleParameter> siParams = new List<OracleParameter>();

            siParams.Add(new OracleParameter("IncidentID", int.Parse(IncidentID)));
            siParams.Add(new OracleParameter("IncidentStatus", safetIncidentStatus));

            return OracleDwarf.ExecuteStoredProcedureWithParams(ShemAndPkg + Common.Utilities.GetCurrentMethod(), siParams);

         }

      

        public static DataTable GetFixActionsByID(int incidentID)
        {
            return OracleDwarf.ExecuteStoredProcedureWithParams(
                ShemAndPkg + Common.Utilities.GetCurrentMethod(),
               new List<OracleParameter> { new OracleParameter("IncID", incidentID)},
                "cur");
        }


        public static DataTable openNewFixAct(FixAction fixAction)
        {
            List<OracleParameter> fAParams = new List<OracleParameter>();
            List<OracleParameter> siParams = new List<OracleParameter>();

            //fAParams.Add(new OracleParameter("ACTID", OracleDbType.Int32, ParameterDirection.Output));
            fAParams.Add(new OracleParameter("IncidentID", int.Parse(fixAction.IncidentID)));
            fAParams.Add(new OracleParameter("EmpId", fixAction.EmpId));
            fAParams.Add(new OracleParameter("DeadLine", fixAction.DeadLine));
            fAParams.Add(new OracleParameter("FixActTODO", fixAction.FixActTODO));
            fAParams.Add(new OracleParameter("FixActionStatus", fixAction.Status));


            return OracleDwarf.ExecuteStoredProcedureWithParams(
                ShemAndPkg + Common.Utilities.GetCurrentMethod(), fAParams,
                "cur");


            //List<OracleParameter> outPramasList = OracleDwarf.ExecuteStoredProcedureWithOutputParamters(ShemAndPkg + Common.Utilities.GetCurrentMethod(), fAParams);



            //return outPramasList.FirstOrDefault().Value.ToString();
        }

        //public static string openNewFixAct(FixAction fixAction)
        //{
        //    List<OracleParameter> fAParams = new List<OracleParameter>();
        //    List<OracleParameter> siParams = new List<OracleParameter>();

        //    //fAParams.Add(new OracleParameter("ACTID", OracleDbType.Int32, ParameterDirection.Output));
        //    fAParams.Add(new OracleParameter("IncidentID", int.Parse(fixAction.IncidentID)));
        //    fAParams.Add(new OracleParameter("EmpId", fixAction.EmpId));
        //    fAParams.Add(new OracleParameter("DeadLine", fixAction.DeadLine));
        //    fAParams.Add(new OracleParameter("FixActTODO", fixAction.FixActTODO));
        //    fAParams.Add(new OracleParameter("FixActionStatus", fixAction.Status));




        //    List<OracleParameter> outPramasList = OracleDwarf.ExecuteStoredProcedureWithOutputParamters(ShemAndPkg + Common.Utilities.GetCurrentMethod(), fAParams);



        //    return outPramasList.FirstOrDefault().Value.ToString();
        //}

        public static DataTable updateFixActionRemarks(List<OracleParameter> siParams)
        {
            return OracleDwarf.ExecuteStoredProcedureWithParams(ShemAndPkg + Common.Utilities.GetCurrentMethod(), siParams,  "cur");
        }

        public static DataTable UpdateSafetyMngAnswerNeedInquiry(List<OracleParameter> spParams)
        {
            return OracleDwarf.ExecuteStoredProcedureWithParams(ShemAndPkg + Common.Utilities.GetCurrentMethod(), spParams);


        }

        public static DataTable UpdateSafetyMngAnswer(List<OracleParameter> spParams)
        {
            return OracleDwarf.ExecuteStoredProcedureWithParams(ShemAndPkg + Common.Utilities.GetCurrentMethod(), spParams);


        }

        public static DataTable getSafetyManager(List<OracleParameter> siParams)
        {
           return OracleDwarf.ExecuteStoredProcedureWithParams(ShemAndPkg + Common.Utilities.GetCurrentMethod(), siParams, "cur");
        }

        public static DataTable GetFixActions()
        {
            return OracleDwarf.ExecuteStoredProcedure(ShemAndPkg + Common.Utilities.GetCurrentMethod(), "cur");
        }

        public static DataTable SetIncidentStasusToFinish(List<OracleParameter> siParams)
        {

            return  OracleDwarf.ExecuteStoredProcedureWithParams(ShemAndPkg + Common.Utilities.GetCurrentMethod(), siParams, "cur"); ;
        }
    }
}
