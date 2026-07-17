import { Component, OnInit }      from '@angular/core';
import { CommonModule }            from '@angular/common';
import { RouterLink }              from '@angular/router';
import { HeaderComponent, UserProfile } from '@shared/components/header/header.component';

@Component({
  selector:    'app-home',
  standalone:  true,
  imports:     [CommonModule, RouterLink, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrls:   ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  // TODO: inject UserService and load from API
  currentUser: UserProfile = {
    name:  'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
  };

  timeGreeting = '';

  get firstName(): string {
    return this.currentUser?.name?.split(' ')[0] ?? 'Welcome';
  }

  ngOnInit(): void {
    const h = new Date().getHours();
    if (h < 12)      this.timeGreeting = 'morning';
    else if (h < 17) this.timeGreeting = 'afternoon';
    else             this.timeGreeting = 'evening';
  }
}
