import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss'],
  providers: [MessageService]
})
export class MessagesComponent implements OnInit {

  constructor(private messageService: MessageService) { }

  ngOnInit() {
  }



  showSuccess() {
    this.messageService.add({severity: 'success', summary: 'Success Message', sticky:true, detail: 'Order submitted.' })
  }

  showError() {
    this.messageService.add({severity: 'error', summary: 'Error Message', detail: 'Order submitted.' })
  }

  showInfo() {
    this.messageService.add({severity: 'info', summary: 'Info Message', detail: 'Order submitted.' })
  }

  showWarn() {
    this.messageService.add({severity: 'warn', summary: 'Warn Message', detail: 'Order submitted.' })
  }

  showConfirm() {
    this.messageService.clear();
    this.messageService.add({ key: 'confirm', sticky: true, summary: 'שאלה כלשהי', detail: 'צריך אישור מהמשתמש?'})
  }

  onConfirm () {
    this.messageService.clear('confirm');
    alert("confirm");
  }

  onReject() {
    this.messageService.clear('confirm');
  }
}
