import { Component, OnInit } from '@angular/core';

import { IUserRequest, UserRequestStepStatus } from '@shared/models/user-request.model';
import { PathItem } from '@shared/models/path-item.model';

@Component({
  selector: 'app-direction-approval',
  templateUrl: './direction-approval.component.html',
  styleUrls: ['./direction-approval.component.scss']
})
export class DirectionApprovalComponent implements OnInit {
  userRequest2: IUserRequest = {
    name: 'כותרת הבקשה',
    steps: [
      { label: 'יוזם', status: UserRequestStepStatus.done, assignee: 'לינה אלגרה' },
      { label: 'ראש מנהל', status: UserRequestStepStatus.done, assignee: 'ישראל', hasError: true, errorMessage: '* עליך להעביר תשובה לביטחון על מנת להמשיך בתהליך' },
      { label: 'מנהל מפעל', status: UserRequestStepStatus.done, assignee: 'שאול שאולי' },
      { label: 'ממונה בטחון', status: UserRequestStepStatus.inProgress, subSteps: ['שיוך ליעדה', 'ממתין לועדה'] },
      { label: 'מש״א ועדת שאול', status: UserRequestStepStatus.todo, additionalInfo: { title: 'מש״א | ועדת שאול', content: 'בלה בלה בלה בלה בלה' }, assignee: 'בנצור יעלי' },
      { label: 'ועדה', status: UserRequestStepStatus.todo },
      { label: 'בלה', status: UserRequestStepStatus.todo },
      { label: 'מת״ש', status: UserRequestStepStatus.todo },
      { label: 'יוזם', status: UserRequestStepStatus.todo },
      { label: 'מאושר', status: UserRequestStepStatus.todo, isFinalStep: true }
    ]
  }

  userRequest1: IUserRequest = {
    name: 'כותרת הבקשה',
    steps: [
      { label: 'יוזם', status: UserRequestStepStatus.done, assignee: 'לינה אלגרה' },
      { label: 'ראש מנהל', status: UserRequestStepStatus.done, assignee: 'ישראל' },
      { label: 'מנהל מפעל', status: UserRequestStepStatus.done, assignee: 'שאול שאולי' },
      { label: 'ממונה בטחון', status: UserRequestStepStatus.inProgress, subSteps: ['שיוך ליעדה', 'ממתין לועדה'] },
      { label: 'מש״א ועדת שאול', status: UserRequestStepStatus.todo, additionalInfo: { title: 'מש״א | ועדת שאול', content: 'בלה בלה בלה בלה בלה' } },
      { label: 'ועדה', status: UserRequestStepStatus.todo, assignee: 'בנצור יעלי' },
      { label: 'בלה', status: UserRequestStepStatus.todo },
      { label: 'מת״ש', status: UserRequestStepStatus.todo },
      { label: 'יוזם', status: UserRequestStepStatus.todo },
      { label: 'מאושר', status: UserRequestStepStatus.todo, isFinalStep: true }
    ]
  }

  path: PathItem[] = [
    { value: 'מהדורות', isActive: false },
    { value: 'אישור מנהלים', isActive: false },
    { value: 'סוגי אישורים', isActive: true }
  ]

  tabs = ["אישור", "שגוי"];
  currentTab = this.tabs[0];

  constructor() { }

  ngOnInit() {
  }

}
