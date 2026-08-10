import { SelectItem } from 'primeng/api';

export enum OrderBy { 
    ID = 1,
    Description = 2
}


export class OrderByUtils {

    static description(orderBy: OrderBy): string {
        if (typeof(orderBy) === 'string') {
            orderBy = <OrderBy>OrderBy['' + orderBy];
        }
        switch (orderBy) {
            case OrderBy.ID:
                return 'קוד';
            case OrderBy.Description:
                return 'תיאור';
            default:
                return '';
        }

    } 



    static getKeys(): number[] {
        return Object.keys(OrderBy)
        .map(key => Number(key))
        .filter(key => !isNaN(key));
    }

    static getValues(): string[] {
        return this.getKeys()
        .map(key => OrderBy[key]);
    }

    static getSelectOptions(): SelectItem[] {
        return this.getKeys()
        .sort((a, b) => a - b)
        .map(key => ({ label: this.description(key), value: key }));
    }
}