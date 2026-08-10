using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.Helpers
{
    public static class SqlDbHelper
    {
        #region Members

        private static string CONNECTION_STRING = GetConnectionString();
        private static string SystemCode = string.Empty;

        #endregion

        #region "Private functions"
        private static string GetKeyValueFromRegistry(string keyPath, string keyName)
        {
            try
            {
                if (true)
                {

                }
                Microsoft.Win32.RegistryKey key = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(keyPath, false);
                string ConnectionString = key.GetValue(keyName).ToString();
                if (string.IsNullOrEmpty(ConnectionString ))
                {
                    throw new Exception("connection string not in registry");
                }
                return ConnectionString;
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
            }
            return null;
        }

        private static string GetConnectionString()
        {
            var SystemCode = ConfigurationManager.AppSettings["OracleSystemCode"] ?? string.Empty;
            var ConnectionString = ConfigurationManager.AppSettings.Get("ConnectionString") ?? string.Empty;
            var keyVal = GetKeyValueFromRegistry("SOFTWARE\\IAIApplications\\" + SystemCode, ConnectionString);
            if (string.IsNullOrEmpty(keyVal))
                return string.Empty;

            string result = DPAPIEncryption.DPAPI.Decrypt(keyVal);

            return result;
        }
        #endregion

        #region Public methods

        /// <summary>
        /// excecute stored procedure     
        /// </summary>
        /// <param name="spName">The fullname of the stored procedure</param>
        /// <returns></returns>

        public static DataTable ExecuteSqlstring(string commandText)
        {
            DataTable datatable = new DataTable();

            using (SqlConnection objConn = new SqlConnection(CONNECTION_STRING))
            using (SqlCommand objComm = new SqlCommand())
            {
                try
                {
                    objComm.Connection = objConn;
                    objComm.CommandText = commandText;//"select * from .."
                    objComm.CommandType = CommandType.Text; // for string
                    objConn.Open();
                    objComm.ExecuteNonQuery();

                    DataSet ds = new DataSet();
                    SqlDataAdapter adapter = new SqlDataAdapter(objComm);
                    adapter.Fill(ds);

                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }

                    return datatable;
                }
                catch (Exception ex) { throw ex; }
            }
        }

        public static DataTable ExecuteStoredProcedure(string spName)
        {
            DataTable datatable = new DataTable();

            using (SqlConnection objConn = new SqlConnection(CONNECTION_STRING))
            using (SqlCommand objComm = new SqlCommand())
            {
                objComm.Connection = objConn;
                objComm.CommandText = spName;
                objComm.CommandType = CommandType.StoredProcedure;

                try
                {
                    objConn.Open();
                    objComm.ExecuteNonQuery();

                    DataSet ds = new DataSet();
                    SqlDataAdapter adapter = new SqlDataAdapter(objComm);
                    adapter.Fill(ds);

                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                    return datatable;
                }
                catch (Exception ex) { throw ex; }
            }

        }

        public static List<string> ExecuteStoredProcedureWithOutPutParamters(string spName,
                                                                        List<SqlParameter> spParams,
                                                                        string[] outVariables)
        {
            List<string> list = new List<string>();
            using (SqlConnection objConn = new SqlConnection(CONNECTION_STRING))
            using (SqlCommand objComm = new SqlCommand())
            {
                try
                {
                    objComm.Connection = objConn;
                    objComm.CommandText = spName;
                    objComm.CommandType = CommandType.StoredProcedure;

                    foreach (var curDicItem in spParams)
                    {
                        objComm.Parameters.Add(curDicItem); // add parameters for sp
                    }
                    objConn.Open();
                    objComm.ExecuteNonQuery();

                    for (int i = 0; i < outVariables.Length; i++)
                    {
                        list.Add(objComm.Parameters[outVariables[i].ToString()].Value.ToString().Trim());
                    }

                    return list;
                }
                catch (Exception ex) { throw ex; }
            }
        }



        /// <summary>
        /// excecute procedure s with params
        /// </summary>
        /// <param name="spName">The fullname of the stored procedure</param>
        /// <param name="spParams"> Set of parameters</param>
        /// <returns></returns>
        public static DataTable ExecuteStoredProcedureWithParams(
                                                        string spName,
                                                        List<SqlParameter> spParams)
        {
            DataTable datatable = new DataTable();


            using (SqlConnection objConn = new SqlConnection(CONNECTION_STRING))
            using (SqlCommand objComm = new SqlCommand())

            {
                try
                {
                    objComm.Connection = objConn;
                    objComm.CommandText = spName;
                    objComm.CommandType = CommandType.StoredProcedure;

                    foreach (var curDicItem in spParams)
                    {
                        objComm.Parameters.Add(curDicItem); // add parameters for sp
                    }

                    objConn.Open();
                    DataSet ds = new DataSet();
                    SqlDataAdapter adapter = new SqlDataAdapter(objComm);
                    adapter.Fill(ds);

                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                    return datatable;
                }
                catch (Exception ex)
                {
                    Console.WriteLine(ex.Message);
                    throw ex;
                }
            }
        }


        public static DataSet ExecuteStoredProcedureWithMultiResultSet(
                                            string spName,
                                            string[] refCursorName)
        {
            DataTable datatable = new DataTable();

            using (SqlConnection objConn = new SqlConnection(CONNECTION_STRING))
            using (SqlCommand objComm = new SqlCommand())
            {
                try
                {
                    objComm.Connection = objConn;
                    objComm.CommandText = spName;
                    objComm.CommandType = CommandType.StoredProcedure;

                    foreach (var item in refCursorName)
                    {
                        objComm.Parameters.Add(item, SqlDbType.Text).Direction = ParameterDirection.Output;
                    }

                    objConn.Open();
                    objComm.ExecuteNonQuery();
                    DataSet ds = new DataSet();
                    SqlDataAdapter adapter = new SqlDataAdapter(objComm);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0)
                        return ds;
                    else return null;
                }
                catch (Exception ex) { throw ex; }
            }

        }

        public static DataSet ExecuteStoredProcedureWithMultiResultSet(
                                            string spName,
                                            List<SqlParameter> spParams,
                                            string[] refCursorName)
        {
            DataTable datatable = new DataTable();


            using (SqlConnection objConn = new SqlConnection(CONNECTION_STRING))
            using (SqlCommand objComm = new SqlCommand())
            {
                objComm.Connection = objConn;
                objComm.CommandText = spName;
                objComm.CommandType = CommandType.StoredProcedure;
                foreach (var curDicItem in spParams)
                {
                    objComm.Parameters.Add(curDicItem); // add parameters for sp
                }
                if (refCursorName.Length > 0)
                {
                    foreach (var item in refCursorName)
                    {
                        objComm.Parameters.Add(item, SqlDbType.Text).Direction = ParameterDirection.Output;
                    }
                }

                try
                {
                    objConn.Open();
                    objComm.ExecuteNonQuery();
                    DataSet ds = new DataSet();
                    SqlDataAdapter adapter = new SqlDataAdapter(objComm);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0)
                        return ds;
                    else return null;
                }
                catch (Exception ex) { throw ex; }

            }


        }

        public static DataTable ExecuteStoredProcedureWithParams(ref SqlTransaction transactionContext, string spName, List<SqlParameter> spParams,string refCursorName = "")
        {
            DataTable datatable = new DataTable();
            SqlConnection objConn;

            try
            {
                if (transactionContext == null)
                {
                    objConn = new SqlConnection(CONNECTION_STRING);
                    objConn.Open();
                    transactionContext = objConn.BeginTransaction();
                }
                else
                {
                    objConn = transactionContext.Connection;
                }

                SqlCommand objComm = new SqlCommand(spName, objConn);
                objComm.CommandType = CommandType.StoredProcedure;

                foreach (var curDicItem in spParams)
                {
                    objComm.Parameters.Add(curDicItem); // add parameters for sp
                }
                if (!string.IsNullOrEmpty(refCursorName)) { objComm.Parameters.Add(refCursorName, SqlDbType.Text).Direction = ParameterDirection.Output; /*add ref cursor for output*/}


                DataSet ds = new DataSet();
                SqlDataAdapter adapter = new SqlDataAdapter(objComm);
                adapter.Fill(ds);

                if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                return datatable;
            }
            catch (Exception ex) { throw ex; }
            finally { /* objConn.Close(); */ }
        }

        #endregion
    }
}
