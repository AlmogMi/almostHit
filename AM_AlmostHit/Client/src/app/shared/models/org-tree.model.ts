import { TreeNode } from 'primeng/api';
import { OrgUnitType } from '@shared/enums/org-unit-type.enum';


export interface OrgTreeNode extends TreeNode {
      data?: OrgUnit
}



export class OrgUnit {
      id: string;
      idDisplay?: string;
      nodeId: string;
      label: string;
      Parent?: string;
      Type?: OrgUnitType;
      TextDDL?: string;
      isSuperior?: boolean;


      static toManyTreeNode(orgTrees: OrgUnit[]) {
            if (!orgTrees) {
                  return [];
            }
            return orgTrees.map(orgTrees => this.toTreeNode(orgTrees));
      }


      static toTreeNode(orgTree: OrgUnit): OrgTreeNode {
            return {
                  icon: OrgUnit.getIcon(orgTree),
                  label: orgTree.label,
                  data: orgTree,
                  hintLabel: 'פתח פרטי רמה',
                  hintLink: '/home',
                  // children:  OrgUnit.toManyTreeNode(orgTree.children)

            } as OrgTreeNode;

      }


      private static getIcon(orgTree: OrgUnit): string {
            if (orgTree.Type == OrgUnitType.O) {
                  return ' icon-material-group_add ';
            }
            else if (orgTree.isSuperior) {
                  return 'icon-material-person ';
            }
            else if (orgTree.Type == OrgUnitType.E) {
                  return 'icon-material-person_outline ';
            }
            return '';


      }
}