using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Common
{
    public static class Convertor
    {

        public static string DATE_FORMAT_ORACLE = "dd/MM/yyyy HH:mm:ss";


        public static string ToStringOracleFormat(this DateTime? date)
        {
            if (!date.HasValue)
            {
                return String.Empty;
            }
            return date.Value.ToStringOracleFormat();
        }

        public static string ToStringOracleFormat(this DateTime date)
        {
            return date.ToString(DATE_FORMAT_ORACLE);
        }

        public static DateTime? ToDateTime(this string strDate)
        {
            DateTime res;

            if(!DateTime.TryParse(strDate, out res)){
                return res;
            }
            return null;
        }

        public static bool ToBool(this string str)
        {
            if (str == "1")
            {
                return true;
            }
            else
            {
                return false;
            }
        }

        public static string ToString(this bool Boll)
        {
            if (Boll)
            {
                return "1";
            }
            else
            {
                return "0";
            }
        }

        public static Byte[] ToOracleGuid(this Guid guid)
        {
            return flipEndian(guid).ToByteArray();
        }
        public static Guid ToGuid(this Byte[] oracleGuid)
        {
            Guid guid = new Guid(oracleGuid);
            return flipEndian(guid);
        }


        private static Guid flipEndian(Guid guid)
        {
            var newBytes = new byte[16];
            var oldBytes = guid.ToByteArray();

            for (var i = 8; i < 16; i++)
                newBytes[i] = oldBytes[i];

            newBytes[3] = oldBytes[0];
            newBytes[2] = oldBytes[1];
            newBytes[1] = oldBytes[2];
            newBytes[0] = oldBytes[3];
            newBytes[5] = oldBytes[4];
            newBytes[4] = oldBytes[5];
            newBytes[6] = oldBytes[7];
            newBytes[7] = oldBytes[6];

            return new Guid(newBytes);

        }

    }
}