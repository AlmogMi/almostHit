using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Models
{
    public static class Enums
    {
        public enum Gender
        {
            Male = 0,
            Female = 1
        }
        public enum Role
        {
            Unauthorized = 0, 
            AppUser = 1,
            SafetyManager = 2,
           
        }
        public enum EnMessageType
        {
            ErrorMsg = 0,
            Information = 1
        }

        public enum NotificationType
        {
            Asterisk = 1,
            Cube = 2,
            Meeting = 3,
            Refresh = 4
        }


        public enum InterfaceDirection
        {
            NONE = -1,
            IN = 0,
            OUT = 1
        }


        #region Description
        public static string Description(this Gender gender)
        {
            switch (gender)
            {
                case Gender.Male:
                    return "זכר";
                case Gender.Female:
                    return "נקבה";
                default:
                    return "";
            }

        }



        public static string Description(this Role role)
        {
            switch (role)
            {
                //case Role.Unauthorized:
                //    return "אין תפקיד";
                //case Role.Developer:
                //    return "מפתח";
                //case Role.AppManager:
                //    return "אחראי אפליקציה";
                //case Role.DeptManager:
                //    return "מנהל ";
                //case Role.Admins:
                //    return "מנהל";
                default:
                    return "";
            }

        }

        public static string Description(this EnMessageType enMessageType)
        {
            switch (enMessageType)
            {
                case EnMessageType.ErrorMsg:
                    return "שגיאה";
                case EnMessageType.Information:
                    return "מידע";
                default:
                    return "";
            }
        }


        #endregion


        #region Tiles

        public enum BankItemState
        {
            Disabled = 0,
            Active = 1,
            ActiveIfRed = 2
        }


        public enum TileSize
        {
           Default = 0,
           XS_1_1 = 1,
           SM_1_2 = 2,
           MD_2_2 = 3,
           LG_3_3 = 4,
           FullPage = 5
        }

        #endregion Tiles

    }
}
