import { Route } from '@angular/router';
import { Role } from '../enums/role.enum';



export interface MenuRoute extends Route {
    data?: MenuRouteDetails;
    url?: string;
}

export interface MenuRouteDetails {
    label?: string;
    icon?: string;
    order?: number;
    roles?: Role[];
}
