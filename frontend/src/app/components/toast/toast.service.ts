import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
    toastState = new Subject<any>();

  messages: { type: string, text: string }[] = [];

  success(message: string) {
    this.messages.push({ type: 'success', text: message });
    this.autoRemove();
  }

  error(message: string) {
    this.messages.push({ type: 'error', text: message });
    this.autoRemove();
  }

  private autoRemove() {
    setTimeout(() => {
      this.messages.shift();
    }, 3000); // hides toast after 3 seconds
  }
}


