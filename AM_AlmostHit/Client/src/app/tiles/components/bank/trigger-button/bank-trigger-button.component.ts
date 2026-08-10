import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs';
import { Tile } from '../../../models/tile.model';
import { BankItemState } from '../../../enums/bank-item-state.enum';

import { Store, select } from '@ngrx/store';
import * as fromTile from '../../../state';
import * as bankActions from '../../../state/actions/bank.actions';


import { SelectItem } from 'primeng/api';
import { OrderByUtils, OrderBy } from '../../../enums/order-by.enum';


@Component({
  selector: 'tile-bank-trigger-button',
  templateUrl: './bank-trigger-button.component.html',
  styleUrls: ['./bank-trigger-button.component.scss']
})
export class BankTriggerButtonComponent implements OnInit {
  isOpen = false;

  constructor(private store: Store<fromTile.State>) { }

  ngOnInit() {
   
  }

  toggle() {
    this.isOpen = !this.isOpen;
    if(this.isOpen){
      this.store.dispatch(new bankActions.Open());
    }
    else{
      this.store.dispatch(new bankActions.Close());
    }
  }
}
