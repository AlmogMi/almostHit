using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Common
{
    public class Consts
    {
        public const string FatalDBErrorText = "קיימת תקלה בהתקשרות לבסיס הנתונים. נא פנה למנהל המערכת";
        public const string FatalSystemErrorText = "קיימת תקלה במערכת, נא פנה למנהל המערכת/נסה שנית מאוחר יותר";
        public const string UserNotDefinedErrorText = "אינך מוגדר במערכת, <a href =" + "http://arsn.maman.iai/arsn01/Forms/RequestForms.aspx target=_blank >לחץ כאן לבקשת הרשאה</a>";
        public const string RestrictedUserPage = "אינך מורשה לדף זה";
        public const string SystemNameHeb = "תשתיות ממן";
        public const string SystemName = "Template Builder";
        public const string ReqFieldsValidator = "יש להזין את שדות החובה המסומנים ב *";
        public const string dFuturityStartDate = "לא ניתן להזין תאריך התחלה עתידי";
        public const string dFuturityEndDate = "לא ניתן להזין תאריך סיום עתידי";
        public const string dEndDateBeforeStartDate = "תאריך סיום קודם לתאריך התחלה";
        public const string NoData = "לא קיימים נתונים";
        public const string gvSelectException = "ארעה שגיאה בשליפת נתונים";
        public const string gvSelectNoData = "לא נמצאו רשומות";
        public const string dbUpdateSucceeded = "העדכון הצליח";
        public const string dbUpdateFailed = "העדכון נכשל";
        public const string IllegalSigns = "יש להזין תווים חוקיים בלבד";
        public const string UserNotDefinedScreenErrorText = "אינך מורשה למסך זה";
        //מקסימום תווים במספר אישי
        public const int EmpNumberLength = 8;
    }
}
