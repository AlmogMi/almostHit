//using Sap.Data.Hana;
//using System;
//using System.Collections.Generic;
//using System.Data;
//using System.Linq;
//using System.Text;
//using System.Threading.Tasks;

//namespace DAL.Helpers
//{
//    public static class HanaDBHelper
//    {
//        private static string CONNECTION_STRING = GetConnectionString();






//        public static DataTable ExcecuteSqlString(string sqlCommand)
//        {


//            using (HanaConnection connection = new HanaConnection(CONNECTION_STRING))
//            {
//                HanaCommand command = new HanaCommand(sqlCommand, connection);
//                command.CommandType = CommandType.Text;

//                try
//                {
//                    connection.Open();
//                    command.ExecuteNonQuery();

//                    DataSet dataSet = new DataSet();
//                    HanaDataAdapter adapter = new HanaDataAdapter(command);
//                    adapter.Fill(dataSet);
//                    if(dataSet.Tables.Count > 0)
//                    {
//                        return dataSet.Tables[0];
//                    }
//                }
//                catch (HanaException ex)
//                {
//                    throw ex;
//                }
//                finally
//                {
//                    connection.Close();
//                }
//                return null;
//            }

//        }



//        #region "Private functions"
//        private static string GetConnectionString()
//        {
//            string conn = "Server=servername:port;Database=dbname;UserID=55555;Password=1234";
//            //string conn = DPAPIEncryption.DPAPI.Decrypt(Utilities.GetKeyValueFromRegistry("SOFTWARE\\IAIApplications\\" + ConfigurationManager.AppSettings["SystemCode"], ConfigurationManager.AppSettings.Get("ConnectionString")));
//            return conn.Replace("\0", "");
//        }
//        #endregion
//    }
//}
