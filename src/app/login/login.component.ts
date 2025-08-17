import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { SessionService } from '../session.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  isSSO = false;
  canSubmitSSO = false; // Se quiser controlar se pode submeter SSO
  errorMessage = '';

  // Lista de domínios habilitados para SSO (pode vir de API)
  ssoDomains = ['gmail.com', 'outraempresa.com'];

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router, private sessionService: SessionService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [{ value: '', disabled: true }, Validators.required]
    });
  }

  onEmailBlur() {
    const email = this.loginForm.get('email')?.value || '';
    const domain = email.split('@')[1] || '';
    this.isSSO = this.ssoDomains.includes(domain);

    if (this.isSSO) {
      this.loginForm.get('password')?.disable();
      this.canSubmitSSO = true; // ou alguma outra lógica
    } else {
      this.loginForm.get('password')?.enable();
      this.canSubmitSSO = false;
    }
  }

  onSubmit() {
    if (this.isSSO) {
      // Redirecionar para o fluxo SSO
      // Exemplo: window.location.href = 'https://sso.empresa.com/login';
      alert('Redirecionando para o Identity Provider...');
      return;
    }

    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.loginApp(email, password);
    }
  }

  loginApp(email: string, password: string){
    this.http.post('http://localhost:8080/login', { email, password })
      .subscribe({
        next: (response: any) => {
          // Aqui você pode salvar o token, redirecionar, etc.
          console.log('Login realizado com sucesso!', response);
          this.sessionService.createSession(response.email, response.nome, response.token);
        },
        error: (error) => {
          this.errorMessage = 'E-mail ou senha inválidos!';
        }
      });
      //this.sessionService.createSession(email, 'teste', 'efsaearear432fef545f4gds');
      this.router.navigate(['/home']);
  }
  
}