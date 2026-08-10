import { Component, OnInit } from '@angular/core';
import { FilesService } from 'app/examples/services/files.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'examples-file-download',
  templateUrl: './file-download.component.html',
  styleUrls: ['./file-download.component.scss']
})
export class FileDownloadComponent implements OnInit {

  fileData: ArrayBuffer;

  constructor(private filesService: FilesService) { }

  ngOnInit() {
  }
  download(fileName: string) {
    this.filesService.download(fileName).subscribe(
      data => {
        saveAs(data, fileName)
      }
    );
  }

  getFile(fileName: string) {
    this.filesService.getFile(fileName)
      .subscribe(
        data => {
          this.fileData = data;
        }
      );
  }


}
