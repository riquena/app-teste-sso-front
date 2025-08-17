import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../session.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent implements OnInit {

constructor(private router: Router, private sessionService: SessionService) {}
  user = {
    name: '',
    email: ''
  };

  ngOnInit(): void {
    // Verifica se o usuario está logado 
    if (!this.sessionService.getSessionData()) {  
      this.router.navigate(['/login']); 
    }
    const sessionData = this.sessionService.getSessionData();
    this.user.name = sessionData.nome;
    this.user.email = sessionData.email;
  }

  logout(){
    this.sessionService.deleteSessionData();
    this.router.navigate(['/login']);    
  }
}
