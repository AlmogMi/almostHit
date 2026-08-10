
import { DoughnutChartComponent } from '@shared/components/doughnut-chart/doughnut-chart.component';
import { DirectionApprovalComponent } from 'app/examples/components/direction-approval/direction-approval.component';
import { SummarizedDataRowComponent } from './components/tile-data/summarizedDataRow/summarizedDataRow.component';
import { TileDataDefaultComponent } from './components/tile-data/default/default.component';
import { SimpleNumberComponent } from './components/tile-data/simple-number/simple-number.component';


  export const TemplatesMap = {
    'DoughnutChart': DoughnutChartComponent,
    'DirectionApproval': DirectionApprovalComponent,
    'SimpleNumber': SimpleNumberComponent,
    'SummarizedDataRow': SummarizedDataRowComponent,
    'TileDefault': TileDataDefaultComponent
  };
