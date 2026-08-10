import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss']
})
export class TabsComponent implements OnInit {
  @Input() tabs: string[] = [];
  @Output() tabSelected = new EventEmitter<string>();

  selectedTab: string;

  constructor() { }

  ngOnInit() {
    if(this.tabs.length) this.selectedTab = this.tabs[0];
  }

  selectTab(val: string): void {
    this.selectedTab = val;
    this.tabSelected.emit(val);
  }

}
