import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  SEESION_DATA: string = "APP_SESSION_DATA";
  constructor() { }

  getSessionData(){
    // Tenta obter os dados da sessão do localStorage
    const sessionDataString = localStorage.getItem(this.SEESION_DATA);
    let sessionData: any = null;
    if (sessionDataString) { 
      try { 
        sessionData = JSON.parse(sessionDataString); 
      } catch (e) { 
        sessionData = null; 
      } 
    }
    return sessionData; 
  }

  deleteSessionData(){
    localStorage.removeItem(this.SEESION_DATA);
  }

  createSession(email: string, nome: string, token: string){
    localStorage.setItem(this.SEESION_DATA, 
      JSON.stringify({'nome': nome, 'email': email, 'token': token}));
  }
}
