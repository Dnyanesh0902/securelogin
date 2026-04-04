// import { Injectable } from '@angular/core';
// import { Firestore, collection, addDoc } from '@angular/fire/firestore';

// @Injectable({
//   providedIn: 'root'
// })
// export class FirebaseService {

//   constructor(private firestore: Firestore) {}

//   saveFailedLogin(data: any) {

//     const ref = collection(this.firestore, 'failed-logins');

//     return addDoc(ref, data);

//   }

// }

import { Injectable } from '@angular/core';
import { Database, ref, push } from '@angular/fire/database';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  constructor(private db: Database) {}

  saveFailedLogin(data: any) {

    const dbRef = ref(this.db, 'failed-logins');

    return push(dbRef, data);

  }

}