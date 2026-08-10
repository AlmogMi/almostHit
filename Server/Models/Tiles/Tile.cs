using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static Models.Enums;

namespace Models.Tiles
{
    public class Tile
    {
        public string ID;
        public string Icon;
        public string Name;
        public string Description;
        public GridPosition GridPosition;
        public Dictionary<TileSize, string> Components;
        public string[] Tags;
        public BankItemState BankState;
        public bool IsMandatory;
        public int Order;



        public Tile()
        {

        }

        public Tile(DataRow r)
        {
            this.ID = r.Field<string>("id");
            this.Description = r.Field<string>("description");
            this.Icon = r.Field<string>("icon");
            this.IsMandatory = r.Field<string>("ismandatory").ToLower() == "true" ? true : false;
            this.Name = r.Field<string>("name");
            this.Order = Convert.ToInt32(r.Field<decimal>("ordervalue"));
            this.Tags = r.Field<string>("tags").Split(';');
            this.BankState = (BankItemState)Convert.ToInt32(r.Field<decimal>("bankstate"));

            this.GridPosition = new GridPosition();
            this.GridPosition.Cols = Convert.ToInt32(r.Field<decimal>("size_x"));
            this.GridPosition.Rows = Convert.ToInt32(r.Field<decimal>("size_y"));
            this.GridPosition.X = Convert.ToInt32(r.Field<decimal>("pos_x"));
            this.GridPosition.Y = Convert.ToInt32(r.Field<decimal>("pos_y"));

            this.Components = new Dictionary<TileSize, string>();
            this.Components[TileSize.XS_1_1] = r.Field<string>("a");
            this.Components[TileSize.SM_1_2] = r.Field<string>("b");
            this.Components[TileSize.MD_2_2] = r.Field<string>("c");
            this.Components[TileSize.LG_3_3] = r.Field<string>("d");
            this.Components[TileSize.FullPage] = r.Field<string>("e");
        }
    }
}