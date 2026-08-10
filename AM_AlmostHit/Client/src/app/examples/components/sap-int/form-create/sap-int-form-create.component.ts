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
import { InterfaceDirectionUtils } from 'app/search/enums/interface-direction.enum';

@Component({
  selector: 'sap-int-form-create',
  templateUrl: './sap-int-form-create.component.html',
  styleUrls: ['./sap-int-form-create.component.scss']
})
export class SapIntFormCreateComponent implements OnInit, OnDestroy {

  @Output()
  onFormClose = new EventEmitter();

  @Output()
  onFormSaved= new EventEmitter();

  newSapInt: SapInt = new SapInt();
  subscriptions: Subscription[] = [];

  frm: FormGroup;
  get InterfaceGroup() { return this.frm.get('InterfaceGroup'); }
  get InterfaceName() { return this.frm.get('InterfaceName'); }
  get InterfaceDesc() { return this.frm.get('InterfaceDesc'); }
  get InterfaceDirection() { return this.frm.get('InterfaceDirection'); }
  get InterfaceResponsible() { return this.frm.get('InterfaceResponsible'); }
  get CategoryResponsible() { return this.frm.get('CategoryResponsible'); }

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
    this.initForm();
  }


  initForm() {
    this.frm = this.formBuilder.group({
      InterfaceGroup: null,
      InterfaceName: null,
      InterfaceDesc: null,
      InterfaceDirection: null,
      InterfaceResponsible: null,
      CategoryResponsible: null
    });
  }

  submit( newSapInt: SapInt) {

    this.sapIntService.insertSapInt(newSapInt)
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
