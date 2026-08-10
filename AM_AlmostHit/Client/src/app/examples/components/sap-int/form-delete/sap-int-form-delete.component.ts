import { EventEmitter } from '@angular/core';
import { SapInt } from '../../../models/sap-int.model';
import { Component, OnInit } from '@angular/core';
import { Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import * as globals from '@shared/data/globals.data';
import { SapIntService } from '../../../services/sap-int.service';
import { from, of, Subscription } from 'rxjs';
import { OnDestroy } from '@angular/core';

@Component({
  selector: 'sap-int-form-delete',
  templateUrl: './sap-int-form-delete.component.html',
  styleUrls: ['./sap-int-form-delete.component.scss']
})
export class SapIntFormDeleteComponent implements OnInit {
  @Input()
  sapInt: SapInt;

  @Output()
  onFormClose = new EventEmitter();

  @Output()
  onFormSaved= new EventEmitter();


  constructor(
    private sapIntService: SapIntService) {
  }

  ngOnInit() {

  }

  save() {

    this.sapIntService.deleteSapInt(this.sapInt.Id)
    .subscribe(
      data => {
          this.onFormSaved.emit();
          this.onFormClose.emit();
        },
      error => alert(error));
  }

  close() {
    this.onFormClose.emit();
  }

}
