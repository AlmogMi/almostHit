import { Component, OnInit, Input, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { defaultChartData, defaultChartOptions } from './doughnut-chart-default-data'

@Component({
  selector: 'iai-doughnut-chart',
  templateUrl: './doughnut-chart.component.html',
  styleUrls: ['./doughnut-chart.component.scss']
})
export class DoughnutChartComponent implements OnInit, AfterViewInit {
  @Input() chartData: any;
  @Input() chartOptions: any;

  data: any;
  options: any;
  activeElement: any = null;
  inactiveElementOpacityLevel = 0.5;
  width: number =  150;
  height: number = 150;

  @ViewChild('chart',{static:true})
  chart: ElementRef;

  @ViewChild('chartWrapper',{static:true})
  chartWrapper: ElementRef;

  constructor() { 
    if (this.chartData) {
      this.data = this.chartData;
    } else {
      this.data = defaultChartData;
    }

    this.options = {...defaultChartOptions, ...this.chartOptions};
  }

  ngOnInit() {
  }

  ngAfterViewInit() {
    window.requestAnimationFrame(() => {
      this.chart['chart'].resize();
      this.chooseElementByID(0);
    });
    window.requestAnimationFrame(() => {
      this.updateActiveElementChart();
    });
  }

  chartClick($event) {
    let element = this.chart['chart'].getElementsAtEvent($event)[0];
    this.chooseArc(element);
  }

  chooseElementByID(index) {
    let element = this.chart['chart'].getDatasetMeta(0).data[index]; 
    this.chooseArc(element);
  }

  resize(data){
    window.requestAnimationFrame(() => {
      this.chart['chart'].resize();
    });
    window.requestAnimationFrame(() => {
      this.updateActiveElementChart();
    });
  }

  chooseArc(element) {
    window.requestAnimationFrame(() => {
      this.chart['chart'].update();
    });
    window.requestAnimationFrame(() => {
      if (element){
        if (element == this.activeElement){
          this.activeElement = null;
        } else {
          element._model.outerRadius = element._model.outerRadius + 10;
          element.draw();
          this.activeElement = element;
        } 
      } else {
        this.activeElement = null;
      }
    });
  }

  updateActiveElementChart(){
    if (this.activeElement){
      this.chart['chart'].update();
      this.activeElement._model.outerRadius = this.activeElement._model.outerRadius + 10;
      this.activeElement.draw();
    }
  }

  getActiveValue() {
    if (this.activeElement) {
      return this.data.datasets[0].data[this.activeElement._index];
    }
  }

  getActiveElementIndex() {
    if (this.activeElement){
      return this.activeElement._index;
    }
    else {
      return null;
    }
  }
}
