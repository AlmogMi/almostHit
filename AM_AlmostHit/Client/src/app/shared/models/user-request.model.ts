export class IUserRequest {
  name: string;
  steps: IUserRequestStep[]
}

export class IUserRequestStep {
  label: string;
  status: UserRequestStepStatus;
  isFinalStep?: boolean;
  additionalInfo?: {
    title?: string;
    content?: string;
  };

  assignee?: string;
  subSteps?: string[];
  hasError?: boolean;
  errorMessage?: string;
  isDisabled?: boolean;

  routerLink?: string;
}

export enum UserRequestStepStatus {
  todo = 'todo',
  inProgress = 'in-progress',
  done = 'done',
  disabled = 'disabled'
}