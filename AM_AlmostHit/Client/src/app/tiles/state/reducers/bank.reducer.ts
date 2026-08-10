import { BankActions, BankActionTypes } from '../actions/bank.actions';

export interface State {
  opened: boolean;
  hasBeenOpened: boolean;
}

export const initialState: State = {
  opened: false,
  hasBeenOpened: false
}

export function reducer(state = initialState, action: BankActions): State {
  switch (action.type) {
    case BankActionTypes.Open:
      return { ...state, opened: true,  hasBeenOpened: true};

    case BankActionTypes.Close:
      return { ...state, opened: false };

   
    default:
      return state;
  }
}