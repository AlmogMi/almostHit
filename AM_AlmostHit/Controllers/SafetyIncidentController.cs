using Models;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography.X509Certificates;
using System.Web.Http;

namespace AM_AlmostHit.Controllers
{
    public class SafetyIncidentController : ApiController
    {

        [HttpPost]
        public void secCommit()
        {

        }


        [HttpPost, AllowAnonymous]

        public bool OpenNewIncident([FromBody] JObject data)
        {
            //public static List<>
           SafetyIncident incident = JsonConvert.DeserializeObject<Models.SafetyIncident>(data["SafetyIncident"].ToString());
            
            return BL.SafetyIncidentManager.OpenNewSafetyIncident(incident);
        }

      


        [HttpGet, AllowAnonymous]
        public DataTable GetSafetyIncidents()
        {
            return BL.SafetyIncidentManager.GetSafetyIncidents();
        }

        [HttpGet, AllowAnonymous]
        public DataTable GetSafetyIncidentByID(string incidentID)
        
        {
           
            return BL.SafetyIncidentManager.GetSafetyIncidentByID(int.Parse(incidentID));
        }

        //[HttpGet, AllowAnonymous]
        //public bool openNewFixAct([FromBody] JObject data)
        //{
        //    FixAction fixAction = JsonConvert.DeserializeObject<Models.FixAction>(data["FixAction"].ToString());

        //    return BL.SafetyIncidentManager.openNewFixAct(fixAction);
        //}

        [HttpPost, AllowAnonymous]
        public bool UpdateSafetyMngAnswer([FromBody] JObject data)
        {
            string RootCause = data["RootCause"].ToString();
            string isNeedInquiry = data["isNeedInquiry"].ToString();
            string ResponsibleEmpID = data["ResponsibleEmpID"].ToString();
            string ResponsibleEmpFullName = data["ResponsibleEmpFullName"].ToString();
            string SafetyMngID = data["SafetyMngID"].ToString();
            string SafetyMngFullName = data["SafetyMngFullName"].ToString();
            string IncidentID = data["IncidentID"].ToString();



            return BL.SafetyIncidentManager.UpdateSafetyMngAnswer(IncidentID, RootCause, isNeedInquiry, ResponsibleEmpID, ResponsibleEmpFullName, SafetyMngID, SafetyMngFullName);
        }

        [HttpPost, AllowAnonymous]
        public bool UpdateSafetyMngAnswerNeedInquiry([FromBody] JObject data)
        {
            string isNeedInquiry = data["isNeedInquiry"].ToString();
            string SafetyMngID = data["SafetyMngID"].ToString();
            string SafetyMngFullName = data["SafetyMngFullName"].ToString();
            string IncidentID = data["IncidentID"].ToString();



            return BL.SafetyIncidentManager.UpdateSafetyMngAnswerNeedInquiry(IncidentID, isNeedInquiry, SafetyMngID, SafetyMngFullName);
        }


        [HttpGet, AllowAnonymous]
        public DataTable updateFixActionRemarks(string FIXACTID, string Remarks, string IncidentID)
        {
           
            return BL.SafetyIncidentManager.updateFixActionRemarks(FIXACTID, Remarks, IncidentID);
        }


        [HttpPost, AllowAnonymous]
        public DataTable openNewFixActions([FromBody] JObject data)
        {
            FixAction fixAction = JsonConvert.DeserializeObject<Models.FixAction>(data["fixAct"].ToString());

            return BL.SafetyIncidentManager.openNewFixActions(fixAction);
        }




        [HttpPost, AllowAnonymous]
        public DataTable SetIncidentStasusToFinish([FromBody] JObject data)
        {

            string incidentID = data["incidentID"].ToString();
            string IncidentEmpID = data["IncidentEmpID"].ToString();
            string ResponsibleEmpID = data["ResponsibleEmpID"].ToString();
            string IncidentDesc = data["IncidentDesc"].ToString();
            string SafetyMngID = data["SafetyMngID"].ToString();
            


            // FixAction fa =data["*property"].ToObject<FixAction>();
            //var v = data["*property"].ToObject<object>();

            FixAction fixAction = JsonConvert.DeserializeObject<Models.FixAction>(data["fixAction"].ToString());

            return BL.SafetyIncidentManager.SetIncidentStasusToFinish(incidentID, IncidentEmpID, ResponsibleEmpID, IncidentDesc, SafetyMngID, fixAction);
           // return BL.SafetyIncidentManager.SetIncidentStasusToFinish(IncidentID);
        }


        //[HttpPost, AllowAnonymous]
        //public FixAction openNewFixActions([FromBody] JObject data)
        //{
        //    FixAction fixAction = JsonConvert.DeserializeObject<Models.FixAction>(data["fixAct"].ToString());

        //    return BL.SafetyIncidentManager.openNewFixActions(fixAction);
        //}



        [HttpGet, AllowAnonymous]
        public  DataTable GetFixActionsByID(string incidentID)
        {
            DataTable dt = new DataTable();
            
            if(incidentID != null)
                dt = BL.SafetyIncidentManager.GetFixActionsByID(incidentID);
            return dt;
        }

        //[HttpGet, AllowAnonymous]
        //public Dictionary<string,List<FixAction>> GetFixActions()
        //{


        //     return  BL.SafetyIncidentManager.GetFixActions();

        //}

        [HttpGet, AllowAnonymous]
        public DataTable GetFixActions()
        {


            return BL.SafetyIncidentManager.GetFixActions();

        }

        [HttpGet, AllowAnonymous]
        public bool getSafetyManager(string IncidentEmpID, string currentUserID)
        {

            return BL.SafetyIncidentManager.getSafetyManager(IncidentEmpID, currentUserID);
             
        }
    }
}