export enum FixActionStaus {

    Open = 1,

    Closed = 2


}

export const FixActionStausDescriptions: Record<FixActionStaus | string, string> = {
    [FixActionStaus.Open]: "פעילות פתוחה",
    [FixActionStaus.Closed]: "פעילות נסגרה",

}


