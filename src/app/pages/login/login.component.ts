import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  attempts = 0;
  timerRunning = false;
  remainingTime = 30;

  private intervalId: any;

  constructor(private firebase: FirebaseService) {}

  // async login() {

  //   console.log("Login clicked");

  //   if (this.timerRunning) return;

  //   if (this.email === "admin@test.com" && this.password === "123456") {

  //     alert("Login Success");
  //     this.attempts = 0;

  //   } else {

  //     this.attempts++;
  //     console.log("Attempts:", this.attempts);

  //     // Firebase ला send
  //     await this.sendFailedLogin();

  //     if (this.attempts >= 3) {
  //       this.startTimer();
  //     }

  //   }
  // }
async login() {

  console.log("Login clicked");

  if (this.timerRunning) return;

  if (this.email === "admin@test.com" && this.password === "123456") {

    alert("Login Success");
    this.attempts = 0;

  } 
  else {

  this.attempts++;
  console.log("Attempts:", this.attempts);

  if (this.attempts === 3) {
    this.startTimer();
  }

  if (this.attempts >= 3) {
    await this.sendFailedLogin();
  }

}
  // else {

  //   this.attempts++;
  //   console.log("Attempts:", this.attempts);

  //   // ⭐ Timer check आधी करा
  //   if (this.attempts >= 3) {
  //     this.startTimer();
  //   }

  //   // Firebase send (async)
  //   this.sendFailedLogin();

  // }

}
  startTimer() {

    console.log("Timer Started");

    this.timerRunning = true;
    this.remainingTime = 30;

    this.intervalId = setInterval(() => {

      this.remainingTime--;

      if (this.remainingTime <= 0) {

        clearInterval(this.intervalId);
        this.timerRunning = false;
        this.attempts = 0;

      }

    }, 1000);

  }

  async sendFailedLogin() {

    try {

      const response = await fetch("https://api.ipify.org?format=json");
      const ipData = await response.json();

      const browser = navigator.userAgent;

      const data = {
        email: this.email,
        ip: ipData.ip,
        browser: browser,
        attempt: this.attempts,
        time: new Date()
      };

      await this.firebase.saveFailedLogin(data);

      console.log("Data sent to Firebase");

    } catch (err) {

      console.error("Firebase error", err);

    }

  }

}