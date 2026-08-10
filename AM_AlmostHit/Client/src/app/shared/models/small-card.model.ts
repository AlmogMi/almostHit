import { ColorsEnum } from '../enums/colors.enum';

import { from } from "rxjs";
export class SmallCardModel {
    constructor() {
    }

    title: string;
    subTitle: string;
    value: number;
    thumbnailColor: ColorsEnum;
}