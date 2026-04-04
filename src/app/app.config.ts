// import { ApplicationConfig } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { routes } from './app.routes';

// import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
// import { provideFirestore, getFirestore } from '@angular/fire/firestore';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideRouter(routes),

//     provideFirebaseApp(() =>
//       initializeApp({
//         apiKey: "AIzaSyBJjvJnPE8peA2lKhL4n6jJyZlYK2ybe0w",
//         authDomain: "slogin-57ede.firebaseapp.com",
//         projectId: "slogin-57ede",
//         storageBucket: "slogin-57ede.appspot.com",
//         messagingSenderId: "1041720212463",
//         appId: "1:1041720212463:web:b493801e607d347daed41a",
//         measurementId: "G-YHBR18VZCK"
//       })
//     ),

//     provideFirestore(() => getFirestore())
//   ]
// };

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideDatabase, getDatabase } from '@angular/fire/database';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyBJjvJnPE8peA2lKhL4n6jJyZlYK2ybe0w",
        authDomain: "slogin-57ede.firebaseapp.com",
        projectId: "slogin-57ede",
        storageBucket: "slogin-57ede.appspot.com",
        messagingSenderId: "1041720212463",
        appId: "1:1041720212463:web:b493801e607d347daed41a",
        measurementId: "G-YHBR18VZCK"
      })
    ),

    provideDatabase(() => getDatabase())
  ]
};