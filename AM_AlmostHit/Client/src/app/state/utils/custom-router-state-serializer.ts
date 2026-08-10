import { Params, RouterStateSnapshot } from '@angular/router';

import { RouterReducerState, RouterStateSerializer } from '@ngrx/router-store';
import { MenuRouteDetails } from '../../core/models/menu-route.model';
import { Injectable } from "@angular/core";

export interface RouterStateUrl {
  url: string;
  params: Params;
  queryParams: Params;
  data?: MenuRouteDetails;
}



@Injectable()
export class CustomSerializer implements RouterStateSerializer<RouterStateUrl> {
  serialize(routerState: RouterStateSnapshot): RouterStateUrl {
    let route = routerState.root;

    while (route.firstChild) {
      route = route.firstChild;
    }

    const { url, root: { queryParams } } = routerState;
    const { params } = route;
    const data = route.data as MenuRouteDetails;

    // Only return an object including the URL, params and query params
    // instead of the entire snapshot.
    return { url, params, queryParams , data };
  }
}