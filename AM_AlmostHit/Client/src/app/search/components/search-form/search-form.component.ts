import { Component, OnInit, OnDestroy, Input, SimpleChange, SimpleChanges, Output, EventEmitter, OnChanges } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Subscription, Observable } from 'rxjs';
import { SearchItemBase, SearchItemUtils } from '../../models/search-item.model';


@Component({
  selector: 'iai-search-form',
  templateUrl: './search-form.component.html',
  styleUrls: ['./search-form.component.scss']
})
export class SearchFormComponent implements OnInit, OnDestroy, OnChanges {
  @Input()
  searchItems: SearchItemBase<any>[] = [];

  @Input()
  formValue: object = {};

  @Output()
  formSubmit: EventEmitter<any> = new EventEmitter<any>();

  @Output()
  formCancel: EventEmitter<any> = new EventEmitter<any>();

  form: FormGroup = new FormGroup({});


  subscriptions: Subscription[] = [];

  constructor() { }

  ngOnInit() {
    this.form = new FormGroup({});
    this.updateForm(this.searchItems ? this.searchItems : []);
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.updateForm(this.searchItems ? this.searchItems : []);
  }


  updateForm(searchItems: SearchItemBase<any>[]) {
    const group = {};
    SearchItemUtils.sort(searchItems);
    searchItems.forEach(question => {
      question.value = this.formValue[question.key];
      group[question.key] = question.required ? new FormControl(question.value || '', Validators.required)
        : new FormControl(question.value || '');
    });

    this.form = new FormGroup(group);

  }


  onSubmit() {
    let resultQuery = {};
    Object.keys(this.form.value)
      .filter(key => (
        this.form.value[key] ||
        (Number.isInteger(this.form.value[key]) && !Number.isNaN(this.form.value[key]))
      ))
      .forEach((key) => {
        resultQuery[key] = this.form.value[key];
      });

    this.formSubmit.emit(resultQuery);
  }

  onCancel() {
    this.formCancel.emit();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }
}
