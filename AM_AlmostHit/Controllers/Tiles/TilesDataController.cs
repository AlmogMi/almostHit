using Models.Tiles;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace AM_AlmostHit.Controllers.Tiles
{
    public class TilesDataController : ApiController
    {

        static List<TileData> MOCK_DB = GetSimulatedData4KPI();



        public TileData Get(string id)
        {
            TileData res = MOCK_DB.Find(t => t.TileId == id);
            // System.Threading.Thread.Sleep(2000);
            return res;
        }

        private static List<TileData> GetSimulatedData4KPI()
        {

            var path = System.Web.Hosting.HostingEnvironment.MapPath("~/App_Data/sampleTile.json");
            string jsonStr = File.ReadAllText(path);
            var tileDataList = JsonConvert.DeserializeObject<List<TileData>>(jsonStr);
            return tileDataList;
        }
    }
}
