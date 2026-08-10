import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-thumbnail',
  templateUrl: './thumbnail.component.html',
  styleUrls: ['./thumbnail.component.scss']
})
export class ThumbnailComponent implements OnInit {

  @Input() value: number | string = 0;
  @Input() backgroundColor: string = '#21272E';
  @Input() isSmall:boolean = false;
  constructor() { }

  ngOnInit() {
  }


  getBg() {
    return {
      'background-color': this.backgroundColor
    }
  }

  getSize(){
    if(this.isSmall) return ['small'];
  }
}
