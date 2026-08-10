using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Models.Tiles
{
    public class TileData
    {
        public string TileId { set; get; }
        public ChartData ChartData { set; get; }

        public object ChartOptions { set; get; }
        public object Summarized { set; get; }
        public object Detailed { set; get; }

        public TileData() {
        }
    }
}
