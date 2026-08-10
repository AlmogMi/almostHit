import { UserDetailsService } from './user-details.service';

import { Router, Route } from '@angular/router';
import { Injectable, Predicate } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { filter, tap, map } from 'rxjs/operators';
import { MenuRoute } from '../models/menu-route.model';
import { Role } from '../enums/role.enum';
//import { LoadedRouterConfig } from '@angular/router/__ivy_ngcc__/fesm2015';

@Injectable({
  providedIn: 'root'
})
export class MenuRouteService {
  private _allRoutesFlat: MenuRoute[];
  private _menuRoutes: MenuRoute[];

  constructor(private router: Router, private userDetailsService: UserDetailsService) {
    this.initAllRoutesFlat();
    this.initUrl(this._allRoutesFlat);
  }

  findRouteByUrl(url: string): MenuRoute {
    let mUrl = url.split(';')[0];
    let route = this.getAllRoutesFlat().
      find(r => r.url === mUrl);
    return route;
  }

  getMenuRoutes(): Observable<MenuRoute[]> {
    if (this._menuRoutes) {
      return of(this._menuRoutes);
    }
    return this.userDetailsService.getRole()
      .pipe(
        tap(role => this.initMenuRoutes(role)),
        tap(_ => this.initUrl(this._menuRoutes)),
        map(_ => this._menuRoutes)
      );
  }

  getAllRoutesFlat(): MenuRoute[] {
    return this._allRoutesFlat;
  }

  // region Init
  private initMenuRoutes(role: Role = Role.Unauthorized) {
    let appRouting = this.clone(this.router.config);
    appRouting.forEach(r => r.children &&
      (r.children = r.children.filter(c => c.component && c.data && c.data.order && c.data.order >= 0)));
    appRouting = appRouting.filter(r =>
      ((r.children && r.children[0]) || r.component || r.loadChildren) &&
      r.data && r.data.order && r.data.order >= 0);
    appRouting = this.filterByRole(appRouting, role);
    this.sort(appRouting);
    this._menuRoutes = appRouting;
  }

  private initAllRoutesFlat() {
    let appRouting = this.clone(this.router.config);
    this._allRoutesFlat = MenuRouteService.flatten(appRouting);
  }

  private initUrl(menuRoutes: MenuRoute[], urlPrefix = '') {
    menuRoutes.forEach(
      route => {
        route.url = `${urlPrefix}/${route.path}`;
        if (route.children) {
          this.initUrl(route.children as MenuRoute[], route.url);
        }
      }
    );
  }
  // endregion Init




  // region Helpers
  clone(routes: Route[]): MenuRoute[] {
    let allRoutes = routes.map<MenuRoute>(r => {
      let mr: MenuRoute = {};
      return Object.assign(mr, r);
    });

    allRoutes.forEach ( r => {
      if(r.children) {
        r.children  =   this.clone(r.children);
      } 

      // if(r.loadChildren && r['_loadedConfig']) {
      //   let loadedConfig = <LoadedRouterConfig>(r)['_loadedConfig'];
      //   let loadedChildren = this.clone(loadedConfig.routes);
      //   r.children = r.children? r.children: [];
      //   r.children.push(...loadedChildren);
      // }
    });
    return allRoutes;
  }

  private sort(routes: MenuRoute[]) {
    routes.forEach(r => r.children &&
      (r.children = r.children
        .sort((c1, c2) => (!c1.data || !c1.data.order) ? 1 :
          (!c2.data || !c2.data.order) ? -1 :
            c1.data.order - c2.data.order)));
    routes = routes
      .sort((r1, r2) => (!r1.data || !r1.data.order) ? 1 :
        (!r2.data || !r2.data.order) ? -1 :
          r1.data.order - r2.data.order);

  }

  static flatten(routes: MenuRoute[]): MenuRoute[] {
    return routes.reduce(function (result, next) {
      result.push(next);
      if (next.children ) {
        result = result.concat(MenuRouteService.flatten(next.children as MenuRoute[]));
      }
      return result;
    }, []);
  }

  private filterByRole(routes: MenuRoute[], role: Role): MenuRoute[] {
    routes.forEach(r => r.children &&
      (r.children = r.children.filter(c => !c.data || !c.data.roles || c.data.roles.indexOf(role) !== -1)));
    routes = routes.filter(r =>
      ((r.children && r.children[0]) || r.component || r.loadChildren) &&
      (!r.data || !r.data.roles || r.data.roles.indexOf(role) !== -1)
    );
    return routes;
  }

  // endregion Helpers

}
