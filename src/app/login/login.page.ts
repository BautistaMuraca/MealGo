import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonicModule  
  ]
})
export class LoginPage {
  email: string = '';
  password: string = '';
  errorMessage = '';

  constructor(private router: Router) {}

  // método temporal de login de prueba
  login() {
    if (this.email === 'test@example.com' && this.password === '1234') {
      this.router.navigateByUrl('/home');
    } else {
      this.errorMessage = 'Credenciales incorrectas';
    }
  }
}

