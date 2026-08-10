using DAL;
using Models.Tiles;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL
{
    public static class TilesManager
    {
        #region Tiles
        public static List<Tile> GetTiles(string userId)
        {
            try
            {
                DataTable dt = TilesDal.GetTiles(userId);
                return dt.Rows.OfType<DataRow>().Select(r => new Tile(r)).ToList();

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public static void UpdateTile(Tile tile, string userId)
        {
            try
            {
                TilesDal.UpdateTile(userId, tile);


            }
            catch (Exception ex)
            {
                throw ex;
            }
        }



        #endregion
    }
}
