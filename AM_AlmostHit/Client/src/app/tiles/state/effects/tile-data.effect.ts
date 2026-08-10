import { Injectable } from "@angular/core";
import { Actions, ofType ,Effect} from "@ngrx/effects";

import { map, mergeMap, switchMap } from 'rxjs/operators';
import * as tileDataActions from '../actions/tile-data.actions';
import { tap } from 'rxjs/internal/operators';
import { TileDataService } from '../../services/tile-data.service';

@Injectable()
export class TileDataEffect {


    constructor(private actions$: Actions,
        private tileDataService: TileDataService) {

    }

    @Effect()
    loadTileData$ = this.actions$.pipe(
            ofType<tileDataActions.LoadTileData>(tileDataActions.TileDataActionTypes.LoadTileData),
            mergeMap((action) =>  {
                return this.tileDataService.getTileData(action.payload.tileId)
            }),
            map(res => new tileDataActions.UpdateTileData({tileData: res})
        )
    )
   

}


