export enum FixActionStatus {

    Open = 1,
    
    Closed = 2

   
}

export const FixActionStausDescriptions: Record<FixActionStatus | string, string> = {
    [FixActionStatus.Open]: "פעילות פתוחה",
    [FixActionStatus.Closed]: "פעילות נסגרה", 
   
}


