using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data;
using DAL;
using Models;
using System.Configuration;
using Common;
using Core.Models;
using System.Net;
using System.ServiceModel;
using System.Security.Principal;
using System.ServiceModel.Security;

namespace BL
{
    public static class CoreManager
    {

        #region UserData
        public static Enums.Role GetUserRole(string UserIdentity)
        {
            try 
            {
                //string userIdentity = Common.Utilities.GetCurrentUser();
                //string[] username = userIdentity.Split('\\');

                //Common.UserIDService.UserIDSoapClient userIdService = new Common.UserIDService.UserIDSoapClient("UserIDSoap");

                //if (userIdService.IsMember(ConfigurationManager.AppSettings["ADAdminGroup"], username[1], username[0])) {
                //    return Enums.Role.Admins;
                //}
                //if (userIdService.IsMember(ConfigurationManager.AppSettings["ADDeveloperGroup"], username[1], username[0])) {
                //    return Enums.Role.Developer;
                //}
                //if (userIdService.IsMember(ConfigurationManager.AppSettings["ADAuthorizationGroup"], username[1], username[0])) {
                //    return Enums.Role.AppUser;
                //}
                //return Enums.Role.Unauthorized;
                return Enums.Role.AppUser;

            }
            catch (Exception ex)
            {
                return Enums.Role.Unauthorized;
            }
        }
        public static UserDetails GetUserDetails(string identity, Enums.Role role = Enums.Role.Unauthorized)
        {
            string[] username = identity.Split('\\');
            return GetUserDetails(username[1], username[0], role);
        }
        public static UserDetails GetUserDetails(string userId, string domain, Enums.Role role = Enums.Role.Unauthorized)
        {
            Common.UserIDService.UserIDSoapClient userIdClient = new Common.UserIDService.UserIDSoapClient("UserIDSoap");
            Common.UserIDService.UserDetails userDetails = userIdClient.GetUserData(userId, domain);
            return new UserDetails()
            {
                UserID = userId,
                UserDomain = domain,
                NumberID = userDetails.ExtensionAttribute1,
                FirstName = userDetails.IaiHebFname,
                LastName = userDetails.IaiHebLname,
                Department = userDetails.iaiDepartmentNumber,
                RoleId = role
            };
        }

        public static string GetUserNumberID()
        {
            string userIdentity = Common.Utilities.GetCurrentUser();
            if (string.IsNullOrEmpty(userIdentity))
            {
                throw new Exception("No User Identity");
            }
            string[] username = userIdentity.Split('\\');

            Common.UserIDService.UserIDSoapClient userIdService = new Common.UserIDService.UserIDSoapClient("UserIDSoap");
            return userIdService.GetADProperty("ExtensionAttribute1", username[1], username[0]);
        }

        public static string GetPicture()
        {

            Common.EmpPictureService.PictureSoapClient empPicService = new Common.EmpPictureService.PictureSoapClient("PictureSoap");
            empPicService.ClientCredentials.Windows.AllowedImpersonationLevel = TokenImpersonationLevel.Impersonation;
            byte[] bytes = empPicService.getUserImage();
            string picString;

            try
            {
                picString = System.Convert.ToBase64String(bytes, 0, bytes.Length);
            }
            catch (Exception ex)
            {
                picString = "";//put default Picture;               
            }

            return picString;
        }
        #endregion

        #region  Usage
        public static void InsertUsageLog(string empNumber, string userId)
        {
            Common.UsageService.UsageSoapClient usageSoapClient = new Common.UsageService.UsageSoapClient("UsageSoap");
            usageSoapClient.InsertUserLog(Utilities.GetAppName(), empNumber, userId);
        }
        #endregion

        #region Notifications



        public static List<Notification> GetNotifications()
        {
            try
            {
                string userNumberId = GetUserNumberID();
                DataTable dt = CoreDal.GetNotifications(userNumberId);
                return dt.Rows.OfType<DataRow>().Select(r => new Notification(r)).ToList();
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public static void UpdateNotificationAsRead(int id)
        {
            try
            {
                CoreDal.UpdateNotificationAsRead(id);
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        #endregion
    }



}