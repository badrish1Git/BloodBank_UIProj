import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router   // ✅ ADD THIS

  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onLogin() {

    if (this.loginForm.invalid) {
      alert('Please fill all fields correctly');
      return;
    }

    const loginData = this.loginForm.value;

    console.log('Login Request:', loginData);

      this.authService.login(loginData).subscribe({
      next: (response) => {
        console.log('Login Success:', response);
           // ✅ 1. Save JWT Token (IMPORTANT)
        localStorage.setItem('token', response.token);
        alert('Login Successful');
           // ✅ 2. Navigate to Dashboard
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Login Error:', error);
        alert('Invalid Credentials');
      }
    });
  }
}