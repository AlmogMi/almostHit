import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'enumDesc'
})
export class EnumDescPipe implements PipeTransform {

  public transform(value: string, descriptionType: Record<string, string>): string {
        return descriptionType[value];
    }


}