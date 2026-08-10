using DAL.Helpers;
using Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Oracle.ManagedDataAccess.Client;
using System.Data;
using System.ServiceModel.Security.Tokens;
using Newtonsoft.Json;

namespace BL
{
    public class SafetyIncidentManager
    {


        private static numberID.NumberID numID = new numberID.NumberID();

        public static DataTable GetSafetyIncidents()
        {
            return DAL.SafetyIncidentDAL.GetSafetyIncidents();
        }

        public static DataTable GetSafetyIncidentByID(int incidentID)
        {
          

            return DAL.SafetyIncidentDAL.GetSafetyIncidentByID(incidentID);
        }

        public static DataTable GetFixActionsByID(string incidentID)
        {


            return DAL.SafetyIncidentDAL.GetFixActionsByID(int.Parse(incidentID));
        }

        public static bool OpenNewSafetyIncident(SafetyIncident incident)
        {
            List<OracleParameter> siParams = new List<OracleParameter>();
            siParams.Add(new OracleParameter("IncidentID", OracleDbType.Int32, ParameterDirection.Output));
            siParams.Add(new OracleParameter("IncidentEmpID", incident.IncidentEmpID));
            siParams.Add(new OracleParameter("IncidentEmpFullName", incident.IncidentEmpFullName));
            siParams.Add(new OracleParameter("IncidentDate", incident.IncidentDate));
            siParams.Add(new OracleParameter("IncidentPlace", incident.IncidentPlace));
            siParams.Add(new OracleParameter("IncidentDesc", incident.IncidentDesc));
            siParams.Add(new OracleParameter("INCIDENTSTATUS", SafetyIncidentStatus.SafetyManager.ToString()));


            string incidentID =  DAL.SafetyIncidentDAL.OpenNewSafetyIncident(siParams);

         

            List<OracleParameter> safetyMngParams = new List<OracleParameter>();
            safetyMngParams.Add(new OracleParameter("IncidentEmpID", incident.IncidentEmpID));

            DataTable dt = DAL.SafetyIncidentDAL.getSafetyManager(safetyMngParams);

            string mailTo = "";
           

            foreach (DataRow dr in dt.AsEnumerable())
            {
                mailTo += dr.Field<string>("EmployeeID") + (';');
            }


            sendMail(mailTo, incidentID, incident.IncidentDesc, MailType.newSafetyIncident, null);

            return true;
        }

        public static bool UpdateSafetyMngAnswer(string IncidentID, string rootCause, string isNeedInquiry, string responsibleEmpID, string ResponsibleEmpFullName, string SafetyMngID, string SafetyMngFullName)
        {

            List<OracleParameter> siParams = new List<OracleParameter>();

            //fAParams.Add(new OracleParameter("IncidentID", int.Parse(fixAction.IncidentID)));
            siParams.Add(new OracleParameter("IncidentID", int.Parse(IncidentID)));
            siParams.Add(new OracleParameter("rootCause", rootCause));
            siParams.Add(new OracleParameter("isNeedInquiry", isNeedInquiry));
            siParams.Add(new OracleParameter("responsibleEmpID", responsibleEmpID));
            siParams.Add(new OracleParameter("responsibleEmpFullName", ResponsibleEmpFullName));
            siParams.Add(new OracleParameter("SafetyMngID", SafetyMngID));
            siParams.Add(new OracleParameter("SafetyMngFullName", SafetyMngFullName));
            //if(isNeedInquiry == "0")
            //{ 

                siParams.Add(new OracleParameter("INCIDENTSTATUS", SafetyIncidentStatus.Responsible.ToString()));

            //}
            //else
            //{
            //    siParams.Add(new OracleParameter("INCIDENTSTATUS", SafetyIncidentStatus.NeedInquiry.ToString()));
            //}

            DAL.SafetyIncidentDAL.UpdateSafetyMngAnswer(siParams);

            sendMail(responsibleEmpID +";", IncidentID, "", MailType.responsible, null);

            return true;
        }

        public static bool UpdateSafetyMngAnswerNeedInquiry(string incidentID, string isNeedInquiry, string safetyMngID, string safetyMngFullName)
        {
            List<OracleParameter> siParams = new List<OracleParameter>();

            //fAParams.Add(new OracleParameter("IncidentID", int.Parse(fixAction.IncidentID)));
            siParams.Add(new OracleParameter("IncidentID", int.Parse(incidentID)));
           
            siParams.Add(new OracleParameter("isNeedInquiry", isNeedInquiry));
            siParams.Add(new OracleParameter("SafetyMngID", safetyMngID));
            siParams.Add(new OracleParameter("SafetyMngFullName", safetyMngFullName));
            siParams.Add(new OracleParameter("INCIDENTSTATUS", SafetyIncidentStatus.NeedInquiry.ToString()));
           
            DAL.SafetyIncidentDAL.UpdateSafetyMngAnswerNeedInquiry(siParams);

           

            return true;
        }

        public static DataTable openNewFixActions(FixAction fixAction)
        {

            fixAction.Status = FixActionStatus.Open.ToString();
            //int.TryParse(DAL.SafetyIncidentDAL.openNewFixAct(fixAction), out int fixPK);
            //fixAction.ACTID = fixPK;


            DAL.SafetyIncidentDAL.updateSafetyIncidentStatus(fixAction.IncidentID, SafetyIncidentStatus.FixAction.ToString());
            DataTable dt = DAL.SafetyIncidentDAL.openNewFixAct(fixAction);
            fixAction.ACTID = int.Parse(dt.Rows[0]["ACTID"].ToString());
            sendMail(fixAction.EmpId + ";", fixAction.IncidentID, "", MailType.newFixAtion, fixAction);

            return dt ;
        }


        //public static FixAction openNewFixActions(FixAction fixAction)
        //{

        //    fixAction.Status = FixActionStatus.Open.ToString();
        //    int.TryParse(DAL.SafetyIncidentDAL.openNewFixAct(fixAction), out int fixPK);
        //    fixAction.ACTID = fixPK;


        //    DAL.SafetyIncidentDAL.updateSafetyIncidentStatus(fixAction.IncidentID, SafetyIncidentStatus.FixAction.ToString());

        //    return fixAction;
        //}

        public static DataTable updateFixActionRemarks(string FIXACTID, string Remarks, string IncidentID)
        {
            List<OracleParameter> siParams = new List<OracleParameter>();
            DataTable dataTable = new DataTable();

            siParams.Add(new OracleParameter("FIXACTID", FIXACTID));
            siParams.Add(new OracleParameter("Remarks", Remarks));
            siParams.Add(new OracleParameter("IncidentID", IncidentID));
         

            return dataTable =  DAL.SafetyIncidentDAL.updateFixActionRemarks(siParams);

          
        }

      

        public static bool  getSafetyManager(string IncidentEmpID, string currentUserID)
        {
            List<OracleParameter> siParams = new List<OracleParameter>();
           

            siParams.Add(new OracleParameter("IncidentEmpID", IncidentEmpID));

            var results =  DAL.SafetyIncidentDAL.getSafetyManager(siParams).AsEnumerable().Where(row => row["EmployeeID"].ToString().Contains("00" + currentUserID)); //"00729756"


            return results.Any();


        }

        public static void sendMail(string EmailToID,  string incidentID, string IncidentDesc, MailType mailType, FixAction fixAction, string recAndReqName = "", string date = "", string time = "")
        {
            try
            {
                //Page page = (Page)HttpContext.Current.Handler;

               
                string mailSubject = null;
                string msgBodyInHtml = null;
                string EmailFrom = "appmaakav@maman.iai";
                string systemName = "ממערכת כמעט ונפגע";
                string systemPurpose = "מערכת כמעט ונפגע";
                string UrlPrefix = "http://localhost:4200/safetyIncident";

                switch(mailType)
                {
                    case MailType.newSafetyIncident:
                        mailSubject = "לידיעתך התקבל דיווח חדש " + systemPurpose + ", לאישורך.";

                        msgBodyInHtml = @"<body dir='rtl' style='font-family: Arial; color: navy; font-size: 18px; background-color: white;'>" +
                                        "<u>" +
                                        "<b>מס' דיווח " + incidentID + " " + systemName + " בנושא " + IncidentDesc+  "</b>" + "</u>" +
                                        "<p style=color: navy>" +
                                        "שלום, נדרש טיפול בדיווח ב" +
                                        systemPurpose +
                                        "<br />" +
                                        "לטיפול בדיווח היכנס" +
                                       "</p>" +
                                        "<a href= '" + UrlPrefix + "?incID=" + incidentID + "' >לחץ עליי</a> " +
                                         "<br />" +
                                        "אין לענות למייל זה" +
                                        "</body>";



                        numID.SendIAIMail(EmailToID, EmailFrom, "", mailSubject, msgBodyInHtml, "", "", "");
                        break;


                    case MailType.responsible:
                        mailSubject = "לידיעתך נבחרת להיות אחראי בירור במסגרת " + systemPurpose + ".";

                        msgBodyInHtml = @"<body dir='rtl' style='font-family: Arial; color: navy; font-size: 18px; background-color: white;'>" +
                                        "<u>" +
                                        "<b>מס' דיווח " + incidentID + " " + systemName + "</b>" + "</u>" +
                                        "<p style=color: navy>" +
                                        "שלום, נדרש טיפול בדיווח ב" +
                                        systemPurpose +
                                        "<br />" +
                                        "לטיפול בדיווח היכנס" +
                                       "</p>" +
                                        "<a href= '" + UrlPrefix + "?incID=" + incidentID + "' >לחץ עליי</a> " +
                                        "</body>";



                        numID.SendIAIMail(EmailToID, EmailFrom, "", mailSubject, msgBodyInHtml, "", "", "");


                        break;

                    case MailType.newFixAtion:
                        mailSubject = "לידיעתך קיבלת משימת פעילות מתקנת במסגרת " + systemPurpose + ".";

                        msgBodyInHtml = @"<body dir='rtl' style='font-family: Arial; color: navy; font-size: 18px; background-color: white;'>" +
                                        "<u>" +
                                        "<b>מס' דיווח " + incidentID + " " + systemName + "</b>" + "</u>" +
                                        "<p style=color: navy>" +
                                        "שלום, נדרש לטפל בפעילות מתקנת ב" +
                                        systemPurpose + " משימה מספר " + fixAction.ACTID +
                                        "<br />" +
                                        "לטיפול במשימה היכנס" +
                                       "</p>" +
                                        "<a href= '" + UrlPrefix + "?incID=" + incidentID + "' >לחץ עליי</a> " +
                                        "</body>";



                        numID.SendIAIMail(EmailToID, EmailFrom, "", mailSubject, msgBodyInHtml, "", "", "");


                        break;


                    case MailType.fixActionClosed:
                        mailSubject = " משימת פעילות מתקנת במסגרת " + systemPurpose + " נסגרה";

                        msgBodyInHtml = @"<body dir='rtl' style='font-family: Arial; color: navy; font-size: 18px; background-color: white;'>" +
                                        "<u>" +
                                        "<b>מס' דיווח " + incidentID + " " + systemName + "</b>" + "</u>" +
                                        "<p style=color: navy>" +
                                        "משימה מספר " +
                                        fixAction.ACTID.ToString() +
                                        " נסגרה<br />" +
                                        "לצפייה בדיווח היכנס" +
                                       "</p>" +
                                        "<a href= '" + UrlPrefix + "?incID=" + incidentID + "' >לחץ עליי</a> " +
                                        "</body>";



                        numID.SendIAIMail(EmailToID, EmailFrom, "", mailSubject, msgBodyInHtml, "", "", "");


                        break;

                    case MailType.incidentFinished:
                        mailSubject = "הטיפול בדיווח מ" + systemPurpose + " הסתיים";

                        msgBodyInHtml = @"<body dir='rtl' style='font-family: Arial; color: navy; font-size: 18px; background-color: white;'>" +
                                        "<u>" +
                                        "<b>הטיפול בדיווח " + incidentID + " - " + IncidentDesc + " הסתיים </b>" + "</u>" +
                                        "<p style=color: navy> <br />" +
                                        "לצפייה בדיווח היכנס" +
                                       "</p>" +
                                        "<a href= '" + UrlPrefix + "?incID=" + incidentID + "' >לחץ עליי</a> " +
                                        "</body>";



                        numID.SendIAIMail(EmailToID, EmailFrom, "", mailSubject, msgBodyInHtml, "", "", "");


                        break;
                }

              
                           
                //numID.send
            }
            catch { }
        }

        //public static Dictionary<string, List<FixAction>> GetFixActions()
        //{
        //    var jSettings = new JsonSerializerSettings
        //    {
        //        FloatParseHandling = FloatParseHandling.Decimal
        //    };


        //    string jstrong = JsonConvert.SerializeObject(DAL.SafetyIncidentDAL.GetFixActions(), Formatting.Indented,jSettings); 

        //    IEnumerable<FixAction> fixActions = JsonConvert.DeserializeObject<List<FixAction>>(jstrong,jSettings);
        //    return (from fa in fixActions
        //            group fa by fa.IncidentID into fixActionsGroup
        //            select new
        //            {
        //                IncidentID = fixActionsGroup.Key,
        //                FixActions = fixActionsGroup.ToList()
        //            }).ToList().ToDictionary(x => x.IncidentID, x => x.FixActions);


        //}

        public static DataTable GetFixActions()
        {

            return DAL.SafetyIncidentDAL.GetFixActions();
        }

        public static DataTable SetIncidentStasusToFinish(string incidentID, string IncidentEmpID, string ResponsibleEmpID, string IncidentDesc, string SafetyMngID,  FixAction fixAction)
        {


            List<OracleParameter> siParams = new List<OracleParameter>();
            siParams.Add(new OracleParameter("IncidentID", incidentID));


            //DataTable dt = DAL.SafetyIncidentDAL.GetFixActionsByID(int.Parse(incident.IncidentEmpID)); ;

            sendMail(fixAction.EmpId + ";", fixAction.IncidentID,"",  MailType.fixActionClosed, fixAction);
            sendMail(IncidentEmpID +";"+ ResponsibleEmpID + ";" + SafetyMngID + ";", incidentID, IncidentDesc, MailType.incidentFinished, fixAction) ;


            return DAL.SafetyIncidentDAL.SetIncidentStasusToFinish(siParams);

            
        }

       
    }
}
