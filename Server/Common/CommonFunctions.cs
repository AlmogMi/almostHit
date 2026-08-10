using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Configuration;




namespace Common
{
    public static class CommonFunctions
    {
     
        //פונקצייה לחישוב ספרת ביקורת
        public static string EmpIdDigitCheck(string en)
        {
            int tot = 0;
            int i, x, b, j;

            for (i = 0; i < en.Length; i++)
            {
                x = 0;
                b = Int32.Parse(en.Substring(i, 1)) * (((i + 1) % 2) + 1);

                for (j = 0; j < b.ToString().Length; j++)
                {
                    x = x + Int32.Parse(b.ToString().Substring(j, 1));
                }
                tot = tot + x;
            }

            return en + ((100 - tot).ToString()).Substring(1, 1);
        }

    }
}