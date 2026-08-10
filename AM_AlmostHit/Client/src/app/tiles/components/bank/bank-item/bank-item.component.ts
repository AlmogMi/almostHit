import { Component, OnInit, Output } from '@angular/core';
import { Tile } from '../../../models/tile.model';
import { Input } from '@angular/core';
import { BankItemState, BankItemStateUtils } from '../../../enums/bank-item-state.enum';
import { EventEmitter } from '@angular/core';


@Component({
  selector: 'tile-bank-item',
  templateUrl: './bank-item.component.html',
  styleUrls: ['./bank-item.component.scss']
})
export class BankItemComponent implements OnInit {

  @Input()
  tile: Tile;

  @Output()
  stateChange: EventEmitter<Tile> = new EventEmitter();

  constructor() { }

  ngOnInit() {
  }


  toggleState() {
      let bankState = BankItemStateUtils.next(this.tile.BankState);
      this.stateChange.emit(Object.assign({}, this.tile, {BankState: bankState}));
  }

}
