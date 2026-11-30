
import { Component, OnInit, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../../services/user-service';
import { ToastrService } from '@iqx-limited/ngx-toastr';

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule],
  templateUrl: './user.html'
})
export class User implements OnInit {

  userForm: FormGroup;
  submitted = false;
  isRegisterMode = signal(false);

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(4)]],
      rememberMe: [false]
    });
  }

  get f() {
    return this.userForm.controls;
  }

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {

      if (sessionStorage.getItem('token')) {
        this.router.navigate(['/dashboard']);
        return;
      }

      const savedName = localStorage.getItem('rememberedName');

      if (savedName) {
        this.userForm.patchValue({
          name: savedName,
          rememberMe: true
        });
      }
    }
  }

  toggleMode(): void {
    this.isRegisterMode.set(!this.isRegisterMode());
    this.submitted = false;
  }

  onSubmit(): void {

    this.submitted = true;

    if (this.userForm.invalid) {
      return;
    }

    const data = {
      name: this.userForm.value.name,
      password: this.userForm.value.password
    };

    if (this.isRegisterMode()) {
      this.register(data);
    } else {
      this.login(data);
    }
  }
  register(data: any): void {
    this.userService.register(data).subscribe({
      next: () => {
        this.toastr.success('Registered successfully. Please login.');
        this.isRegisterMode.set(false);
        this.submitted = false;
      },
      error: (err) => {
        console.log('REGISTER ERROR:', err);
        if (err.status === 0) {
          this.toastr.error('Cannot connect to backend');
        } else if (typeof err.error === 'string') {
          this.toastr.error(err.error);
        } else {
          this.toastr.error('Registration failed: ' + err.status);
        }
      }
    });
  }
 

  login(data: any): void {

    this.userService.login(data).subscribe({
      next: (res) => {

        if (isPlatformBrowser(this.platformId)) {

          sessionStorage.setItem('token', res.token);
          sessionStorage.setItem('userId', String(res.userId));

          if (this.userForm.value.rememberMe) {
            localStorage.setItem('rememberedName', data.name);
          } else {
            localStorage.removeItem('rememberedName');
          }
        }

        this.toastr.success('Login successful');
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.toastr.error('Invalid name or password');
      }
    });
  }
}
