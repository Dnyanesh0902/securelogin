import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  constructor(private firestore: Firestore) {}

  saveFailedLogin(data: any) {

    const ref = collection(this.firestore, 'failed-logins');

    return addDoc(ref, data);

  }

}