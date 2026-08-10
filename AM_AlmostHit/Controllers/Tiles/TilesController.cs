using BL;
using Core.Models;
using Models.Tiles;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace AM_AlmostHit.Controllers.Tiles
{
    public class TilesController : ApiController
    {
        // GET: api/Tiles
        public IEnumerable<Tile> Get()
        {
            string userIdentity = Common.Utilities.GetCurrentUser();
            UserDetails userDetails = CoreManager.GetUserDetails(userIdentity);
            return BL.TilesManager.GetTiles(userDetails.NumberID);
        }

        // GET: api/Tiles/5
        public Tile Get(int id)
        {
            return null;
        }

        // POST: api/Tiles
        public void Post([FromBody]Tile tile)
        {
            string userIdentity = Common.Utilities.GetCurrentUser();
            UserDetails userDetails = BL.CoreManager.GetUserDetails(userIdentity);
            TilesManager.UpdateTile(tile, userDetails.NumberID);
        }

        // PUT: api/Tiles/5
        public void Put(int id, [FromBody]Tile value)
        {
        }

        // DELETE: api/Tiles/5
        public void Delete(int id)
        {
        }
    }
}
