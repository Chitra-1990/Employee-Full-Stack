import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
   imports: [CommonModule],
 templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css']
})
export class ToastComponent implements OnInit {
  show = false;
  message = '';
  type = '';

  constructor(public toast: ToastService) {}

  ngOnInit() {
    this.toast.toastState.subscribe((data: any) => {
      this.type = data.type;
      this.message = data.message;
      this.show = true;

      setTimeout(() => {
        this.show = false;
      }, 3000);
    });
  }
}
