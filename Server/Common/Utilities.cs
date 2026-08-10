using Microsoft.VisualBasic;
using System;
using System.Threading;
using System.Configuration;
using System.Diagnostics;
using System.Runtime.CompilerServices;

namespace Common
{

    public class Utilities
    {

        [MethodImpl(MethodImplOptions.NoInlining)]
        public static string GetCurrentMethod()
        {
            var st = new StackTrace();
            var sf = st.GetFrame(1);

            return sf.GetMethod().Name;
        }

        public static string GetAppName()
        {
            return ConfigurationManager.AppSettings["SystemCode"].ToString();
        }

        public static string GetCurrentUser()
        {
            if (Thread.CurrentPrincipal == null || Thread.CurrentPrincipal.Identity == null || string.IsNullOrEmpty(Thread.CurrentPrincipal.Identity.Name))
            {
                throw new Exception("No User Identity");
            }
            return Thread.CurrentPrincipal.Identity.Name;
        }

        public static string GetKeyValueFromRegistry(string keyPath, string keyName)
        {
            try
            {
                Microsoft.Win32.RegistryKey key = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(keyPath, false);
                string ConnectionString = key.GetValue(keyName).ToString();
                if (string.IsNullOrEmpty(ConnectionString))
                    throw new Exception("connection string not in registry");

                return ConnectionString;
            }
            catch (Exception ex)
            {
                return null;
            }

        }
    }

}


