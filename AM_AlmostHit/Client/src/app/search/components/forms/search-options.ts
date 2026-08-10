export enum SEARCHITEMS {
  Editions = 'מהדורות',
  Editions1 = 'אישור ראש פרוייקט',
  Editions2 = 'אישור מנהלים',
  Editions3 = 'ביטול חתימת מהדורות',
  Prints = 'הדפסות',
  Prints1 = 'הדפסות 1',
  Prints2 = 'הדפסות 2',
  Tables = 'לוחות',
  Search = 'חיפוש'
}

export interface ISearchOption {
  label: string;
  isContainer: boolean;
  subOptions?: string[];
}

export const SearchOptions: ISearchOption[] = [
  {
    label: SEARCHITEMS.Editions,
    isContainer: true,
    subOptions: [SEARCHITEMS.Editions1, SEARCHITEMS.Editions2, SEARCHITEMS.Editions3]
  },
  {
    label: SEARCHITEMS.Prints,
    isContainer: true,
    subOptions: [SEARCHITEMS.Prints1, SEARCHITEMS.Prints2]
  },
  {
    label: SEARCHITEMS.Tables,
    isContainer: false
  },
  {
    label: SEARCHITEMS.Search,
    isContainer: false
  }
]