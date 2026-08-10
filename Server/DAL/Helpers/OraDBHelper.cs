using System;
using System.Collections.Generic;
using System.Data;
using Oracle.ManagedDataAccess;
using Oracle.ManagedDataAccess.Client;
using Oracle.ManagedDataAccess.Types;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Configuration;
using Common;

namespace DAL.Helpers
{
    public class OraDBHelper
    {
    
        #region Members
        private string connectionStr = string.Empty;

        private static OraDBHelper mInstance;
        #endregion

        #region Singleton Implementation


        //hide the Constructor in order to prevent the ability to create instances
        private OraDBHelper()
        {
            try
            {
                if (string.IsNullOrEmpty(connectionStr))
                    connectionStr = GetConnectionString();

            }
            catch
            {
                throw;

            }

        }
        // retrieve the Singleton instance
        public static OraDBHelper Self()
        {
            if (mInstance == null)
            {
                mInstance = new OraDBHelper();
            }
            return mInstance;
        }
        #endregion

        #region Public methods

        /// <summary>
        /// excecute stored procedure     
        /// </summary>
        /// <param name="spName">The fullname of the stored procedure</param>
        /// <param name="refCursorName">set the name of ref cursor  </param>
        /// <returns></returns>
        public DataTable ExecuteSqltring(string spName, string refCursorName = "")
        {
            DataTable datatable = new DataTable();

            using (OracleConnection objConn = new OracleConnection(this.connectionStr))
            {
                OracleCommand objCmd = new OracleCommand();
                objCmd.Connection = objConn;
                objCmd.BindByName = true;
                objCmd.CommandText = spName;
                objCmd.CommandType = CommandType.Text;
                if (!string.IsNullOrEmpty(refCursorName)) { objCmd.Parameters.Add(refCursorName, OracleDbType.RefCursor).Direction = ParameterDirection.Output; /*add ref cursor for output*/}

                try
                {
                    objConn.Open();
                    //objCmd.ExecuteNonQuery();
                    DataSet ds = new DataSet();
                    OracleDataAdapter adapter = new OracleDataAdapter(objCmd);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                    return datatable;
                }
                catch (Exception ex) { throw ex; }
                finally { objConn.Close(); }
            }


        }

        public DataTable ExecuteStoredProcedure(string spName, string refCursorName = "")
        {
            DataTable datatable = new DataTable();

            using (OracleConnection objConn = new OracleConnection(this.connectionStr))
            {
                OracleCommand objCmd = new OracleCommand();
                objCmd.Connection = objConn;
                objCmd.BindByName = true;
                objCmd.CommandText = spName;
                objCmd.CommandType = CommandType.StoredProcedure;
                if (!string.IsNullOrEmpty(refCursorName)) { objCmd.Parameters.Add(refCursorName, OracleDbType.RefCursor).Direction = ParameterDirection.Output; /*add ref cursor for output*/}

                try
                {
                    objConn.Open();
                    //objCmd.ExecuteNonQuery();
                    DataSet ds = new DataSet();
                    OracleDataAdapter adapter = new OracleDataAdapter(objCmd);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                    return datatable;
                }
                catch (Exception ex) { throw ex; }
                finally { objConn.Close(); }
            }






        }


        public List<OracleParameter> ExecuteStoredProcedureWithOutputParamters(string spName, List<OracleParameter> spParams)
        {
            using (OracleConnection objConn = new OracleConnection(this.connectionStr))
            using (OracleCommand objCmd = new OracleCommand())
            {
                try
                {
                    objCmd.Connection = objConn;
                    objCmd.BindByName = true;
                    objCmd.CommandText = spName;
                    objCmd.CommandType = CommandType.StoredProcedure;
                    objCmd.Parameters.AddRange(spParams.ToArray());
                    objConn.Open();
                    objCmd.ExecuteNonQuery();
                    return spParams.Where(x => x.Direction == ParameterDirection.Output).ToList();
                }
                catch (Exception ex) 
                {
                    throw ex; 
                }
            }
        }




        /// <summary>
        /// excecute procedure s with params
        /// </summary>
        /// <param name="spName">The fullname of the stored procedure</param>
        /// <param name="spParams"> Set of parameters</param>
        /// <param name="refCursorName">set the name of ref cursor </param>
        /// <returns></returns>
        public DataTable ExecuteStoredProcedureWithParams(string spName, List<OracleParameter> spParams, string refCursorName = "")
        {
            DataTable datatable = new DataTable();

            using (OracleConnection objConn = new OracleConnection(this.connectionStr))
            using (OracleCommand objCmd = new OracleCommand())
            {
               
                try
                {
                    objCmd.Connection = objConn;
                    objCmd.BindByName = true;
                    objCmd.CommandText = spName;
                    objCmd.CommandType = CommandType.StoredProcedure;

                    foreach (var curDicItem in spParams)
                    {
                        objCmd.Parameters.Add(curDicItem); // add parameters for sp
                    }
                    if (!string.IsNullOrEmpty(refCursorName)) { objCmd.Parameters.Add(refCursorName, OracleDbType.RefCursor).Direction = ParameterDirection.Output; /*add ref cursor for output*/}

                    objConn.Open();
                    DataSet ds = new DataSet();
                    OracleDataAdapter adapter = new OracleDataAdapter(objCmd);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                    return datatable;
                }
                catch (Exception ex)
                {
                    throw ex;
                }

            }


        }


        public DataSet ExecuteStoredProcedureWithMultiResultSet(string spName, string[] refCursorName)
        {
            DataTable datatable = new DataTable();

            using (OracleConnection objConn = new OracleConnection(this.connectionStr))
            using (OracleCommand objCmd = new OracleCommand())
            {

                try
                {
                    objCmd.Connection = objConn;
                    objCmd.BindByName = true;
                    objCmd.CommandText = spName;
                    objCmd.CommandType = CommandType.StoredProcedure;

                    if (refCursorName.Length > 0)
                    {
                        foreach (var item in refCursorName)
                        {
                            objCmd.Parameters.Add(item, OracleDbType.RefCursor).Direction = ParameterDirection.Output;
                        }
                    }
                    objConn.Open();
                    //objCmd.ExecuteNonQuery();
                    DataSet ds = new DataSet();
                    OracleDataAdapter adapter = new OracleDataAdapter(objCmd);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0)
                        return ds;
                    else return null;
                }
                catch (Exception ex) { throw ex; }
            }


        }

        public DataSet ExecuteStoredProcedureWithMultiResultSet(string spName, List<OracleParameter> spParams, string[] refCursorName)
        {
            DataTable datatable = new DataTable();

            using (OracleConnection objConn = new OracleConnection(this.connectionStr))
            using (OracleCommand objCmd = new OracleCommand())
            {

                try
                {
                    objCmd.Connection = objConn;
                    objCmd.BindByName = true;
                    objCmd.CommandText = spName;
                    objCmd.CommandType = CommandType.StoredProcedure;
                    foreach (var curDicItem in spParams)
                    {
                        objCmd.Parameters.Add(curDicItem); // add parameters for sp
                    }
                    if (refCursorName.Length > 0)
                    {
                        foreach (var item in refCursorName)
                        {
                            objCmd.Parameters.Add(item, OracleDbType.RefCursor).Direction = ParameterDirection.Output;
                        }
                    }
                    objConn.Open();
                    objCmd.ExecuteNonQuery();
                    DataSet ds = new DataSet();
                    OracleDataAdapter adapter = new OracleDataAdapter(objCmd);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0)
                        return ds;
                    else return null;
                }
                catch (Exception ex) { throw ex; }
            }


        }

        public DataTable ExecuteStoredProcedureWithParams(ref OracleTransaction transactionContext, string spName, List<OracleParameter> spParams, string refCursorName = "")
        {
            DataTable datatable = new DataTable();

            //OracleCommand objCmd = new OracleCommand();
            //objCmd.Connection = objConn;
            //objCmd.BindByName = true;
            //objCmd.CommandText = spName;
            //objCmd.CommandType = CommandType.StoredProcedure;

            using (OracleConnection objConn = (transactionContext == null) ? new OracleConnection(this.connectionStr) : transactionContext.Connection)
            using (OracleCommand objCmd = new OracleCommand(spName, objConn))
            {
                try
                {


                    if (objConn.State != ConnectionState.Open)
                    {
                        objConn.Open();
                        transactionContext = objConn.BeginTransaction();
                    }

                    objCmd.CommandType = CommandType.StoredProcedure;

                    foreach (var curDicItem in spParams)
                    {
                        objCmd.Parameters.Add(curDicItem); // add parameters for sp
                    }
                    if (!string.IsNullOrEmpty(refCursorName)) { objCmd.Parameters.Add(refCursorName, OracleDbType.RefCursor).Direction = ParameterDirection.Output; /*add ref cursor for output*/}


                    DataSet ds = new DataSet();
                    OracleDataAdapter adapter = new OracleDataAdapter(objCmd);
                    adapter.Fill(ds);
                    if (ds.Tables.Count > 0) { datatable = ds.Tables[0]; }
                    return datatable;
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
        }


        #endregion

        #region "Private functions"


        private string GetConnectionString()
        {
            string conn = DPAPIEncryption.DPAPI.Decrypt(Utilities.GetKeyValueFromRegistry("SOFTWARE\\IAIApplications\\" + ConfigurationManager.AppSettings["OracelSystemCode"], ConfigurationManager.AppSettings.Get("ConnectionString")));
            return conn.Replace("\0", "");
        }


        #endregion
    }




}
