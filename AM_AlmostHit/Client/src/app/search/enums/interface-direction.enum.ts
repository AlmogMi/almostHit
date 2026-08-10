import { SelectItem } from 'primeng/api';

export enum InterfaceDirection {
    ALL = -1,
    IN = 0,
    OUT = 1
}

export class InterfaceDirectionUtils {

    static description(interfaceDirection: InterfaceDirection): string {
        if (typeof(interfaceDirection) === 'string') {
            interfaceDirection = <InterfaceDirection>InterfaceDirection['' + interfaceDirection];
        }
        switch (interfaceDirection) {
            case InterfaceDirection.ALL:
                return 'הכל';
            case InterfaceDirection.IN:
                return 'פנימה';
            case InterfaceDirection.OUT:
                return 'החוצה';
            default:
                return '';
        }
    }


    static getKeys(): number[] {
        return Object.keys(InterfaceDirection)
        .map(key => Number(key))
        .filter(key => !isNaN(key));
    }

    static getValues(): string[] {
        return this.getKeys()
        .map(key => InterfaceDirection[key]);
    }

    static getSelectOptions(): SelectItem[] {
        return this.getKeys()
        .sort((a, b) => a - b)
        .map(key => ({ label: this.description(key), value: key }));
    }
}
