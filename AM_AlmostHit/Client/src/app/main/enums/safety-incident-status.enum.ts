export enum SafetyIncidentStatus {
    NewIncident = 0,
    
    SafetyManager = 1,

    NeedInquiry = 2,

    Responsible = 3,

    FixAction = 4,

    Finished = 5
}

export const SafetyIncidentStatusDescriptions: Record<SafetyIncidentStatus | string, string> = {
    [SafetyIncidentStatus.NewIncident]: "דיווח חדש",
    [SafetyIncidentStatus.SafetyManager]: "ממתין לממונה הביטחות",
    [SafetyIncidentStatus.Responsible]: "הועבר לאחראי הבירור",
    [SafetyIncidentStatus.FixAction]: "הועבר לאחראי פעילות מתקנת",
    [SafetyIncidentStatus.Finished]: "דיווח הסתיים",
    ["finished"]: "דיווח הסתיים",
    [SafetyIncidentStatus.NeedInquiry]: "נדרש תחקיר"
}


export const SafetyIncidentStatusDescriptions2Heb: Record<string, string> = {
    "NewIncident":"דיווח חדש",
    "SafetyManager": "ממתין לממונה הביטחות",
    "NeedInquiry":"נדרש תחקיר",
    "Responsible":"הועבר לאחראי הבירור",
    "FixAction":"הועבר לאחראי פעילות מתקנת",
    "Finished":"דיווח הסתיים"
}


