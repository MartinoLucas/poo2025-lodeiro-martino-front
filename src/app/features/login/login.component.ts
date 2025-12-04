import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { ToastComponent } from '../../shared/ui/toast/toast.component';
import { Title } from '@angular/platform-browser';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-login',
  imports: [
    ButtonModule,
    CheckboxModule,
    InputTextModule,
    PasswordModule,
    FormsModule,
    RouterModule,
    RippleModule,
    ProgressSpinner,
    ReactiveFormsModule,
  ],
  providers: [ToastComponent],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  private router = inject(Router);
  private _toastSvc = inject(ToastComponent);
  private _titleService = inject(Title);
  // private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  protected isLoading = signal<boolean>(false);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  // checked: boolean = false;

  @ViewChild('emailInput') emailInputRef!: ElementRef<HTMLInputElement>;

  ngAfterViewInit(): void {
    // Esperar un ciclo para asegurar que el DOM esté listo
    queueMicrotask(() => {
      this.emailInputRef.nativeElement.focus();
    });
  }

  ngOnInit() {
    this._titleService.setTitle('MEVip - Login');
  }

  singIn() {
    // this.isLoading.set(true);
    // const raw = this.loginForm.getRawValue();
    // this.authService.login({ email: raw.email, password: raw.password }).subscribe({
    //   next: (response) => {
    //     this.router.navigate(['/']);
    //   },
    //   error: (error) => {
    //     this._toastSvc.showError('Login Error', 'Email o Constraseña incorrectos');
    //     this.isLoading.set(false);
    //   },
    // });
  }
}
