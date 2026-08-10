export class FixAction {
    IncidentID: string = '';
    ACTID: string = '';
    EmpId: string = '';
    EmpFullName: string = '';
    FixActTODO : string = '';
    FixActEmpRemarks: string = '';
    FinishDate: Date;
    DeadLine: Date;
    Status: string = '';

    isFixActionDueDate: boolean;

    /**
     *
     */
    constructor(IncidentID?: string, EmpId?: string, FullName?: string, FixActTODO?: string, DeadLine?: Date, FixActEmpRemarks?: string, FixActID?:string) {
        
        this.IncidentID = IncidentID;
        this.EmpId = EmpId;
        this.EmpFullName = FullName;
        this.FixActTODO = FixActTODO;
        this.DeadLine = DeadLine;
        this.FixActEmpRemarks = FixActEmpRemarks;
        this.ACTID = FixActID;

    }
    
    
    

}
