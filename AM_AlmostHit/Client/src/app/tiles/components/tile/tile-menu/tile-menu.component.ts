import { Component, OnInit, OnDestroy, Output, EventEmitter, Input } from '@angular/core';
import { Tile } from 'app/tiles/models/tile.model';
import { BankItemState } from 'app/tiles/enums/bank-item-state.enum';
import { TileSize } from 'app/tiles/enums/tile-size.enum';


@Component({
  selector: 'tile-menu',
  templateUrl: './tile-menu.component.html',
  styleUrls: ['./tile-menu.component.scss']
})
export class TileMenuComponent implements OnInit, OnDestroy {

  @Output()
  refresh = new EventEmitter<any>();

  @Output()
  tileChanged: EventEmitter<Tile> = new EventEmitter();

  @Input()
  tile: Tile;

  displayDescription = false;
  leftClick = 0;
  topClick = 0;
  constructor() {

  }
  refreshData() {
    this.refresh.emit();
  }

  removeTile() {
    this.tileChanged.emit(Object.assign({}, this.tile, { BankState: BankItemState.Disabled }));
  }
  descriptionClicked($event) {
    if ($event) {
      this.leftClick = $event.clientX - 30; //+20;
      this.topClick =  $event.clientY + 30; //-60;
    }
    this.displayDescription = !this.displayDescription;
  }
  menuClass() {
    if (this.tile) {
      return { 'small': Tile.tileSize(this.tile) === TileSize.XS_1_1 || Tile.tileSize(this.tile) === TileSize.SM_1_2 };
    }
    return false;
  }

  ngOnInit() {
  }
  ngOnDestroy() {
  }

}
