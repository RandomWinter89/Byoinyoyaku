import {
  Component,
  HostListener,
  inject,
  Input,
  OnInit,
} from '@angular/core';
import { CommonModule }           from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Router }                 from '@angular/router';
import {AuthService} from '@core/services/auth.service';

export interface UserProfile {
  name:       string;
  email:      string;
  avatarUrl?: string;
}

@Component({
  selector:    'app-header',
  standalone:  true,
  imports:     [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls:   ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  @Input() user: UserProfile | null = null;
  @Input() notifCount = 0;

  menuOpen      = false;
  mobileNavOpen = false;

  get initials(): string {
    if (!this.user?.name) return '?';
    return this.user.name
      .split(' ')
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
  }

  ngOnInit(): void {}

  toggleMenu(): void    { this.menuOpen = !this.menuOpen; }
  closeMenu(): void     { this.menuOpen = false; }
  toggleMobileNav(): void { this.mobileNavOpen = !this.mobileNavOpen; }

  async signOut(): Promise<void> {
    this.menuOpen = false;
    this.auth.logout();
    await this.router.navigate(['/sign']);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.menuOpen = false; }
}
