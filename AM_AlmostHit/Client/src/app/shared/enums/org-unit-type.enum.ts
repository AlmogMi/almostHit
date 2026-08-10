export enum OrgUnitType {
    N = 0,
    E = 1,
    O = 2
}

export class OrgUnitTypeUtils {
    public static description(orgUnitType: OrgUnitType): string {
        if (typeof(orgUnitType) === 'string') {
            orgUnitType = <OrgUnitType>OrgUnitType['' + orgUnitType];
        }
        switch (orgUnitType) {
            case OrgUnitType.N:
                return 'הכל';
            case OrgUnitType.O:
                return 'יחידה ארגונית';
            case OrgUnitType.E:
                return 'עובד';
            default:
                return 'לא נבחר';
        }

    } 
}