import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './Services/authService';
import { MenuBar } from './Components/MenuBar/menubar';
import { Footer } from './Components/Footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MenuBar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isAuthenticated = false;
  userEmail: string | null = null;
  // showMobileMenu = false;
  protected readonly title = signal('Product Management');

  constructor(
    public authService: AuthService,
    private router: Router
  ){}

  
}
