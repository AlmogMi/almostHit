import { SelectItem } from 'primeng/api';
import * as moment from 'moment';

export abstract class SearchItemBase<T> {
    value: T;
    key: string;
    label: string;
    required: boolean;
    order: number;
    controlType: string;

    constructor(options: {
        value?: T,
        key?: string,
        label?: string,
        required?: boolean,
        order?: number,
        controlType?: string
      } = {}) {
      this.value = options.value;
      this.key = options.key || '';
      this.label = options.label || '';
      this.required = !!options.required;
      this.order = options.order === undefined ? 1 : options.order;
      this.controlType = options.controlType || '';
    }

    abstract setValue(value: any);
    // {
    //   if (value) {
    //     this.value = value as T;
    //   }
    //   else {
    //     this.value = value;
    //   }

    // }
  }

export class SearchItemDate extends SearchItemBase<Date> {
    controlType = 'date';
    selectionMode: string; // options: 'single', 'multiple' or 'range'
    constructor(options: {} = {}) {
      super(options);
      this.selectionMode = options['selectionMode'] || 'single';
    }

    setValue(value: any) {
      if (value) {
        this.value = moment(value).toDate();
      } else {
        this.value = value;
      }
    }
  }

  export class SearchItemTextBox extends SearchItemBase<string> {
    controlType = 'textbox';
    type: string;
    constructor(options: {} = {}) {
      super(options);
      this.type = options['type'] || '';
    }

    setValue(value: any) {
        this.value = value;
    }
  }

  export class SearchItemDropdown extends SearchItemBase<any> {
    controlType = 'dropdown';
    options: SelectItem[] = [];
    constructor(options: {} = {}) {
      super(options);
      this.options = options['options'] || [];
      //this.options.unshift({ label: this.label, value: undefined })
    }

    setValue(value: any) {
      if (!value) {
        this.value = null;
      } else if (Number.isInteger(value)) {
        this.value = value;
      } else if (typeof(value) === 'string') {
        this.value = Number.parseInt(value, null);
      } else {
        this.value = value;
      }

    }
  }



  export class SearchItemUtils {
    public static sort(searchItems: SearchItemBase<any>[]) {
        searchItems = searchItems
        .sort((si1, si2) =>  !si1.order ? 1 :
           !si2.order ? -1 :
            si1.order - si2.order);
    }
  }