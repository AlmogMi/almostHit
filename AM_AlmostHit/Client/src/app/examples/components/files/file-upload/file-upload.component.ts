import { Component, OnInit } from '@angular/core';
import { FilesService } from 'app/examples/services/files.service';

@Component({
  selector: 'examples-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent implements OnInit {

  constructor(private filesService: FilesService) { }
  fileData: string;

  ngOnInit() {
  }


  serverUploader(event: any) {
    let files = event.files;
    this.filesService.upload(files)
      .subscribe(
          data => {
            console.log(data);
            alert('הקובץ נשמר בשרת בהצלחה');
          },
          error => {
            console.log(error);
            alert('שגיאה בשמירת הקובץ');
          }
      )
  }

  localUploader(event: any) {
    let files = event.files;

    this.filesService.readFile(files[0])
      .subscribe(
        data => {
          data => console.log(data);
          this.fileData = data;
        }
      )

  }

  clearFileData() {
    this.fileData  ="";
  }

  private openFile() {
    let win = window.open("");
    // let file = 'data:application/pdf;base64,' + this.fileData;
    win.document.write("<iframe width='100%' height='97%' src='" + this.fileData + "'></iframe>");
  }

}
