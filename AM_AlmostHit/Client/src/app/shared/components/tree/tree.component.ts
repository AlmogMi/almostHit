import { Component, OnInit, Input } from '@angular/core';
import { TreeOptions } from './tree-options';
import { TreeNode } from 'primeng/api';
import { OrgUnitsService } from '@shared/services/org-unit-default.service';
import { pipe, Subject, Subscription } from 'rxjs';
import { map, debounceTime, distinctUntilChanged, switchMap, tap, filter } from 'rxjs/operators';
import { OrgUnit, OrgTreeNode } from '@shared/models/org-tree.model';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { OrgUnitType, OrgUnitTypeUtils } from '@shared/enums/org-unit-type.enum';


@Component({
  selector: 'app-tree',
  templateUrl: './tree.component.html',
  styleUrls: ['./tree.component.scss']
})
export class TreeComponent implements OnInit {
  @Output()
  orgUnitSelected: EventEmitter<OrgUnit[]> = new EventEmitter();

  @Input()
  root: OrgUnit = { label: 'תעשיה אווירית', id: '-1', nodeId: '00000000' };

  @Input()
  unitsType: OrgUnitType = OrgUnitType.O;
  // get unitsTypeDescription(): string {
  //   return OrgUnitTypeUtils.description(this.unitsType);
  // }
  OrgUnitType = OrgUnitType;
  OrgUnitTypeUtils =  OrgUnitTypeUtils;


  treeData: TreeNode[] = [];

  autoCompleteText = '';
  autoCompleteData: OrgUnit[] = [];

  selected: OrgUnit[] = [];


  subscriptions: Subscription[] = [];


  constructor(private orgUnitsService: OrgUnitsService) {

  }

  ngOnInit() {
    this.resetTree();
    
  }


  resetTree() {
    this.root = { label: 'תעשיה אווירית', id: '-1', nodeId: '00000000' };
    this.treeData = [OrgUnit.toTreeNode(this.root)];
    this.loadNodeData(this.treeData[0]);
    this.autoCompleteText = '';
    this.selected = [];
  }

  getAutoComplete(prefix: string) {
    // if(!prefix) {
    //   this.getTree();
    //   return;
    // }
    this.orgUnitsService.FindOrgUnits(prefix, this.unitsType)
      .pipe(
        map(data => data ? data.filter(orgUnit => orgUnit.id) : []),
        tap(data => data.forEach(orgUnit => orgUnit.id = orgUnit.id.split(';')[0]))
      )
      .subscribe(data => {
        this.autoCompleteData = data;
      })
  }

  cleanAutoComplete() {
    this.resetTree();
  }


  autoCompleteSelected(orgUnit: OrgUnit) {
    if (orgUnit) {
      this.root = orgUnit;
      this.autoCompleteText = orgUnit.TextDDL;
      this.treeData = [OrgUnit.toTreeNode(this.root)];
      this.loadNodeData(this.treeData[0]);
      this.selected = [];
    }

  }

  loadNodeData(node: OrgTreeNode) {
    if (!node.data || node.data.Type === OrgUnitType.E) {
      return;
    }

    this.orgUnitsService.getOrgUnitChildren(node.data.id, this.unitsType)
      .pipe(
        map(orgUnits => orgUnits.map(orgTree => OrgUnit.toTreeNode(orgTree))),
    )
      .subscribe(data => {
        node.children = data;
      }
      );

  }

  loadChildrenData(node: OrgTreeNode) {
    node.children.forEach(node => this.loadNodeData(node));
  }

  selectNodes() {

    let selectedData = [];    
    if (this.unitsType == OrgUnitType.O) {
      selectedData = this.selected;
    }
    else {
      let selectedFlatten = this.flatten(this.selected);
      selectedData = selectedFlatten
        .map(node => node.data)
        .filter(orgUnit => this.unitsType == OrgUnitType.N || orgUnit.Type == this.unitsType);
    }

    this.orgUnitSelected.emit(selectedData);
  }

  // dropup() {
  //   if(this.root && this.root.Parent) {
  //     this.orgUnitsService.getOrgUnit(this.root.Parent)
  //     .subscribe(data => console.log(data))
  //   }
  // }


  private flatten(orgUnits: OrgTreeNode[]): OrgTreeNode[] {
    return orgUnits.reduce(function (result, next) {
      result.push(next);
      if (next.children) {
        result = result.concat(next.children);
      }
      return result;
    }, []);
  }

}
