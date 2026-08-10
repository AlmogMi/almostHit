using DAL.Helpers;
using Models.Tiles;
using Oracle.ManagedDataAccess.Client;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL
{
    public static class TilesDal
    {
        #region Tiles
        public static DataTable GetTiles(string userId)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("p_userId", userId));


            OraDBHelper ora = OraDBHelper.Self();
            DataTable dt = ora.ExecuteStoredProcedureWithParams("TAPY.PKG_TILES.dashboard", spParams, "p_result");

            return dt;
        }

        public static void UpdateTile(string userId, Tile tile)
        {
            List<OracleParameter> spParams = new List<OracleParameter>();
            spParams.Add(new OracleParameter("pTileId", tile.ID));
            spParams.Add(new OracleParameter("pRow", tile.GridPosition.Rows));
            spParams.Add(new OracleParameter("pCol", tile.GridPosition.Cols));
            spParams.Add(new OracleParameter("pPosX", tile.GridPosition.X));
            spParams.Add(new OracleParameter("pPosY", tile.GridPosition.Y));
            spParams.Add(new OracleParameter("pBankState", (int)tile.BankState));
            spParams.Add(new OracleParameter("pIsMandatory", tile.IsMandatory.ToString().ToLower()));
            spParams.Add(new OracleParameter("pOrderValue", tile.Order));
            spParams.Add(new OracleParameter("pUserId", userId));

            OraDBHelper ora = OraDBHelper.Self();
            ora.ExecuteStoredProcedureWithParams("TAPY.PKG_TILES.UpdateDashboard", spParams);
        }


        #endregion
    }
}
