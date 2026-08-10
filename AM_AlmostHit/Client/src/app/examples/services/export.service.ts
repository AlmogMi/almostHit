import { Injectable } from '@angular/core';
import { saveAs } from 'file-saver';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor() { }

  print() {
    window.print();
  }

  exportToFile() {

  }

  exportToCsv(data: any[], fileName: string = 'exportCsv') {
    fileName = `${fileName}.csv`;
    const replacer = (key, value) => value === null ? '' : value;
    const header = Object.keys(data[0]);
    const csv = data.map(
      row => header.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(',')
    );
    csv.unshift(header.join(','));
    const csvArray = csv.join('\r\n');

    const blob = new Blob(['\ufeff', csvArray], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, fileName);

  }

}
