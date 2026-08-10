import { Action } from '@ngrx/store';

export enum BankActionTypes {
  Open = '[Bank] Open',
  Close = '[Bank] Close'
}

export class Open implements Action {
  readonly type = BankActionTypes.Open
}

export class Close implements Action {
  readonly type = BankActionTypes.Close;
}



export type BankActions = Open
  | Close;