import { Directive, ElementRef, HostListener, OnInit } from '@angular/core';

@Directive({
  selector: '[brackEllips]'
})
export class BracketEllipsisDirective implements OnInit {
  htmlEl: HTMLElement;
  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.htmlEl = this.el.nativeElement;
    const { innerText } = this.htmlEl;
    if(innerText.length > 90) this.htmlEl.innerText = innerText.substring(0,84) + ' [...]';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.htmlEl.style.textDecoration = 'underline';
    this.htmlEl.style.cursor = 'pointer';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.htmlEl.style.textDecoration = 'none';
    this.htmlEl.style.cursor = 'auto';
  }
}