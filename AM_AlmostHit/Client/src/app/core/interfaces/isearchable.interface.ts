import { SearchItemBase } from '../models/search-item.model';
import { HostListener } from '@angular/core';


export interface ISearchable {
    getSearchItems(): SearchItemBase<any>[];
    // onSearch(searchItems: SearchItemBase<any>[]);
    // onSearchCanceled(searchItems: SearchItemBase<any>[]);
}
