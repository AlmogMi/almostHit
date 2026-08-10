import { GridsterItem } from 'angular-gridster2';
import { TileSize } from '../enums/tile-size.enum';
import { BankItemState } from '../enums/bank-item-state.enum';
import { Type } from '@angular/core';


export class Tile {
    ID: string;
    Icon: string;
    Name: string;
    Description: string;
    GridPosition: GridsterItem;
    Components: Map<TileSize, string>; // grid size => component name
    Tags: string[];
    BankState: BankItemState;
    IsMandatory: boolean;
    Order: number;


    component: Type<any>;

    constructor() {

    }



    static tileSize(tile: Tile): TileSize {
        if (!tile.GridPosition || tile.GridPosition.Cols === -1) {
            return TileSize.FullPage;
        }
        let width = tile.GridPosition.Cols;
        let height = tile.GridPosition.Rows;

        if (width === 1 && height === 1) {
            return TileSize.XS_1_1;
        }
        if (width >= 2 && height === 1) {
            return TileSize.SM_1_2;
        }

        return TileSize.MD_2_2;
    }



}

