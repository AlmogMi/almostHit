import { EventEmitter, OnChanges } from '@angular/core';
import { SapInt } from '../../../models/sap-int.model';
import { Component, OnInit } from '@angular/core';
import { Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import * as globals from '@shared/data/globals.data';
import { SapIntService } from '../../../services/sap-int.service';
import { from, of, Subscription } from 'rxjs';
import { OnDestroy } from '@angular/core';
import { InterfaceDirectionUtils } from '../../../../search/enums/interface-direction.enum';

@Component({
  selector: 'sap-int-form-update',
  templateUrl: './sap-int-form-update.component.html',
  styleUrls: ['./sap-int-form-update.component.scss']
})
export class SapIntFormUpdateComponent implements OnInit, OnDestroy, OnChanges {
  @Input()
  sapInts: SapInt[] = [];

  @Output()
  onFormClose = new EventEmitter();

  @Output()
  onFormSaved = new EventEmitter();


  newSapInt: SapInt;
  subscriptions: Subscription[] = [];

  frm: FormGroup;

  SapIntId: number;
  InterfaceGroup: string;
  InterfaceDesc: string;
  Date: Date;

  get Completed() { return this.frm.get('Completed'); }
  get InProgress() { return this.frm.get('InProgress'); }
  get Delayed() { return this.frm.get('Delayed'); }
  get InterfaceDirection() { return this.frm.get('InterfaceDirection'); }
  get LastUpdate() { return this.frm.get('LastUpdate'); }

  he = globals.calendarHebrew;
  
  // calendarInlineStyle = {
  //   'background-color': '#fff',
  //   'color': '#7e8d9c',
  //   'width': '205px',
  //   'border': 'none'
  // };

  interfaceDirectionOptions = InterfaceDirectionUtils.getSelectOptions();

  constructor(private formBuilder: FormBuilder,
    private sapIntService: SapIntService) {

  }

  ngOnInit() {
    this.initForm()
    this.peachForm();
  }

  ngOnChanges() {
 
    if(this.frm) {
      this.peachForm();
    }
    
  }


  initForm() {
    this.frm = this.formBuilder.group({
      Completed: null,
      InProgress: null,
      Delayed: null,
      InterfaceDirection: null,
      LastUpdate: null
    });
  }

  peachForm() {
    let sapInt = Object.assign({}, this.sapInts.length > 0 ? this.sapInts[0] : {}) as SapInt;
    
    this.SapIntId = sapInt.Id;
    this.InterfaceGroup = sapInt.InterfaceGroup;
    this.InterfaceDesc = sapInt.InterfaceDesc;
    this.Date = sapInt.Date as Date;
    
    this.frm.patchValue({
      Completed: sapInt.Completed,
      InProgress: sapInt.InProgress,
      Delayed: sapInt.Delayed,
      InterfaceDirection: sapInt.InterfaceDirection,
      LastUpdate: sapInt.LastUpdate
    });
  }

  submit(sapIntPartial: any) {

    this.sapIntService.updateSapInt(this.SapIntId, sapIntPartial)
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


  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }
}
