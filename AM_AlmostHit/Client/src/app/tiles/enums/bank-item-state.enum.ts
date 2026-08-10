export enum BankItemState {
    Disabled = 0,
    Active = 1
    // ActiveIfRed = 2
}


export class BankItemStateUtils {
    static next(bankItemState: BankItemState) : BankItemState {

        let enumKeysLength = Object.keys(BankItemState).length / 2;
        return (bankItemState + 1) % enumKeysLength;
    }


    static description(bankItemState: BankItemState): string {
        if (typeof(bankItemState) === 'string') {
            bankItemState = <BankItemState>BankItemState['' + bankItemState];
        }
        switch (bankItemState) {
            case BankItemState.Active:
                return 'Active';
            // case BankItemState.ActiveIfRed:
            //     return 'ActiveIfRed';
            case BankItemState.Disabled:
                return 'Disabled';
            default:
                return '';
        }

    } 
}