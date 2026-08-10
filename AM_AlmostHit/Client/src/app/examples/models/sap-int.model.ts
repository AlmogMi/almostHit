import { InterfaceDirection } from '../../search/enums/interface-direction.enum';


export class SapInt {
  Id: number;
  Date: Date | number | string;
  LastUpdate: Date | number | string;
  InterfaceGroup: string;
  InterfaceName: string;
  InterfaceDesc: string;
  InterfaceDirection: InterfaceDirection;
  Completed: number;
  InProgress: number;
  Delayed: number;
  Failed: number;
  FailedNotTreated: number;
  InterfaceResponsible: string;
  CategoryResponsible: string;
  OtherProp1: string;
  OtherProp2: string;
  OtherProp3: string;
  OtherProp4: string;
  OtherProp5: string;
  OtherProp6: string;
  // virtual property
  hasError?: boolean;


  public constructor() {
  }
}
