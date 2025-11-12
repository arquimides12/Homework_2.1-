import { Component } from '@angular/core';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgbAlertModule, CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Alert variables
  alertMessage = 'Anderson Arqu Campos Alvarado - Task 2 NG-Bootstrap';
  showAlert = true;

  // Form variables
  fullName = '';
  savedName = '';

  saveName() {
    this.savedName = this.fullName;
  }
}
