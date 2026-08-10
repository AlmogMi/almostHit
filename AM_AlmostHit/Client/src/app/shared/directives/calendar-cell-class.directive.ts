import { Directive, Input, ElementRef, OnChanges, Renderer2 } from '@angular/core';

import * as moment from 'moment';

@Directive({
  selector: '[calCellClass]'
})
export class CalendarCellClassDirective implements OnChanges {
  @Input('date') date: {day: number, month: number, year: number};
  @Input('dates') dates: Date[];

  span: any;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges() {
    if(!this.el) return;
    const newClass = this.setClass();
    if(!newClass) {
      if(this.span) this.renderer.removeChild(this.el.nativeElement, this.span);
      this.renderer.removeClass(this.el.nativeElement, 'first');
      this.renderer.removeClass(this.el.nativeElement, 'in-range');
      this.renderer.removeClass(this.el.nativeElement, 'last');
      return;
    }
    this.renderer.addClass(this.el.nativeElement, newClass);
  }

  private setClass(): string {
    const _date = moment(this.date);
    const from = (this.dates && this.dates[0]) ? this.dates[0] : null;
    const to = (this.dates && this.dates[1]) ? this.dates[1] : null;
    if(!from || !to) return '';
    if(_date.isSame(from, 'day')) {
      this.span = this.renderer.createElement('span');
      this.renderer.addClass(this.span, 'half-cell-bg');
      this.renderer.appendChild(this.el.nativeElement, this.span);
      return 'first';
    }
    if(_date.isSame(to, 'day')) {
      this.span = this.renderer.createElement('span');
      this.renderer.addClass(this.span, 'half-cell-bg');
      this.renderer.appendChild(this.el.nativeElement, this.span);
      return 'last';
    };
    if(_date.isBetween(from, to, 'day', '()')) return 'in-range';
    return '';
  }
}