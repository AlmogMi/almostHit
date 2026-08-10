
import { Effect, Actions, ofType, } from '@ngrx/effects';
import { map, mergeMap, switchMap } from 'rxjs/operators';
import * as tileActions from '../actions/tile.actions';
import { TileService } from '../../services/tile.service';
import { tap } from 'rxjs/internal/operators';
import { Injectable } from '@angular/core';

@Injectable()
export class TileEffect {


    constructor(private actions$: Actions,
        private tileService: TileService) {

    }


    @Effect()
    generateDashboard$ = this.actions$.pipe(
        ofType(tileActions.TileActionTypes.GenerateDashboard),
        mergeMap(() => this.tileService.generateDashboardFromServer()),
        tap((data) => console.log(data) ),
        map(dashboard => 
            new tileActions.AddTiles({tiles: dashboard}))
    );

    @Effect()
    saveToDb$ = this.actions$.pipe(
        ofType<tileActions.SaveToDB>(tileActions.TileActionTypes.SaveToDB),
        tap((action) => this.tileService.saveTile(action.payload.tile).subscribe(_ => { })),
        map((action) => new tileActions.UpdateTile({tileId: action.payload.tile.ID, tileUpdate: action.payload.tile}))
    );

}