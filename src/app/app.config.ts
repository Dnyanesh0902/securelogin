import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {

  providers: [

    provideRouter(routes),

    // Firebase Connection
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyCgolStp9bpT_rQTBtFGu0Hx74Ipd0qKF4",
        authDomain: "login-test-197a0.firebaseapp.com",
        projectId: "login-test-197a0",
        storageBucket: "login-test-197a0.firebasestorage.app",
        messagingSenderId: "977055388232",
        appId: "1:977055388232:web:728aaa57cf7152cd803e7d",
        measurementId: "G-RMPFGLBJC1"
      })
    ),

    provideFirestore(() => getFirestore())

  ]

};