import { Component, OnInit, Input, OnChanges, EventEmitter, Output } from '@angular/core';

import { IUserRequest, IUserRequestStep } from '../../models/user-request.model';



@Component({
  selector: 'iai-user-request',
  templateUrl: './user-request.component.html',
  styleUrls: ['./user-request.component.scss']
})
export class UserRequestComponent implements OnInit, OnChanges {

  @Output() activeIndexChange = new EventEmitter<number>();

  @Input() userRequest: IUserRequest;
  @Input() fullPageDisplay = false;
  @Input() showBorderBottom = true;

  maskVisible = false;

  constructor() { }

  ngOnChanges() {
    this.setStepsDisabledState();
  }

  ngOnInit() {
    
  }

  private setStepsDisabledState(): void {
    const steps = this.userRequest.steps;
    if(!steps || !steps.length) return;

    const index = steps.findIndex(s => s.hasError);
    if(index === -1) return;

    for(let i=index+1; i<steps.length; i++) {
      steps[i].isDisabled = true;
    }
  }

  setMaskVisibility(step: IUserRequestStep): void {
    if(step.isDisabled || !step.additionalInfo) return;
    this.maskVisible = true;
  }

}
