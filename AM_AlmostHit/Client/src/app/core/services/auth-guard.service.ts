import { UserDetailsService } from './user-details.service';
import { Router, ActivatedRouteSnapshot, CanActivate } from '@angular/router';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { Role } from '../enums/role.enum';

@Injectable({
    providedIn: 'root'
})
export class AuthGuardService implements CanActivate {


    constructor(private userDetailsService: UserDetailsService,
        private router: Router) { }

    canActivate(activatedRoute: ActivatedRouteSnapshot):  boolean | Observable<boolean> {
        return this.userDetailsService.getRole()
        .pipe(
            map(
                role => this.isAuthorized(activatedRoute, role)
            )
        );
    }



    isAuthorized(activatedRoute: ActivatedRouteSnapshot, role: Role): boolean {
        let isAuthorized = !activatedRoute.data ||
            !activatedRoute.data.roles ||
            activatedRoute.data.roles.indexOf(role) !== -1;
        if (!isAuthorized) {
            this.router.navigate(['./unauthorized']);
            return false;
        }
        return true;

    }
}
