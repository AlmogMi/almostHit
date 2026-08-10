
import { Component, OnInit, HostListener } from '@angular/core';
import { SmallCardModel } from '../shared/models/small-card.model';
import { ColorsEnum } from '../shared/enums/colors.enum';

import { IUserRequest, UserRequestStepStatus } from '@shared/models/user-request.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  smallCards: SmallCardModel[];
  mainCards: any[];

  userRequests: IUserRequest[] = [];

  constructor() { }

  ngOnInit() {
    this.cardsInit();
    this.userRequests = [
      {
        name: 'טיול',
        steps: [
          { label: 'מנהל מפעל', status: UserRequestStepStatus.done },
          { label: 'ממונה בטחון', status: UserRequestStepStatus.inProgress },
          { label: 'תחנה', status: UserRequestStepStatus.todo },
          { label: 'תחנה', status: UserRequestStepStatus.todo }
        ]
      },
      {
        name: 'כינוס באילת',
        steps: [
          { label: 'תחנה', status: UserRequestStepStatus.done },
          { label: 'תחנה', status: UserRequestStepStatus.done },
          { label: 'תחנה', status: UserRequestStepStatus.done },
          { label: 'מאושר', status: UserRequestStepStatus.done, isFinalStep: true, additionalInfo: { title: 'אושר', content: 'ועדה הממונה על כל התנאי העובדה בלה בלה בלה בלה' } }
        ]
      },
      {
        name: 'שעות',
        steps: [
          { label: 'תחנה', status: UserRequestStepStatus.done },
          { label: 'מנהל מפעל', status: UserRequestStepStatus.done },
          { label: 'ממונה בטחון', status: UserRequestStepStatus.inProgress, additionalInfo: { title: 'בטיפול', content: 'בקשתך בטיפול, תזדיין בסבלנות!' } },
          { label: 'תחנה', status: UserRequestStepStatus.todo }
        ]

      }
    ]
  }

  cardsInit(): void {
    let _smallCards = [
      { title: "ימי חופש", subTitle: "יצאת ל 32 ימי מחלה במשך שנתיים", value: -4, thumbnailColor: ColorsEnum.red },
      { title: "ימי חופש", subTitle: "יצאת ל 32 ימי מחלה במשך שנתיים", value: 12, thumbnailColor: ColorsEnum.darkOrange },
      { title: "ימי חופש", subTitle: "יצאת ל 32 ימי מחלה במשך שנתיים", value: 0, thumbnailColor: ColorsEnum.black },
      { title: "ימי חופש", subTitle: "יצאת ל 32 ימי מחלה במשך שנתיים", value: 8, thumbnailColor: ColorsEnum.blue }
    ]
    this.smallCards = Object.assign(new Array<SmallCardModel>(), _smallCards)

  }
}
