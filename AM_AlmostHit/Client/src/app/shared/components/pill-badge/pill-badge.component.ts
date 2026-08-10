import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'iai-pill-badge',
  templateUrl: './pill-badge.component.html',
  styleUrls: ['./pill-badge.component.scss']
})
export class PillBadgeComponent implements OnInit {
  @Input() value: number | string;
  @Input() height: number = 28;
  @Input() bgClass: string;
  @Input() bgColor: string;

  fontSize: number = 18;
  pillStyles = {};

  constructor() { }

  ngOnInit() {
    this.pillStyles = {
      'height': this.height,
      'min-width': this.height,
      'background-color': this.bgColor ? this.bgColor : this.bgClass ? 'auto' : '#ddd'
    }
    this.fontSize = Math.round(this.height/1.5);
  }

}
