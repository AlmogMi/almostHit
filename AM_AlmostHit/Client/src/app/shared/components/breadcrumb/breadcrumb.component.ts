import { Component, OnInit, Input } from '@angular/core';
import { PathItem } from '@shared/models/path-item.model';


@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit {
  @Input() path: PathItem[] = [];

  constructor() { }

  ngOnInit() {
  }

}
