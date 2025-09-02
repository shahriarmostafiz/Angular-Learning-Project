import { Component } from '@angular/core';
import { LoginComponent } from './login/login.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ProfileComponent } from './profile/profile.component';
import { CounterComponent } from './counter/counter.component';
// import { RouterOutlet } from '@angular/router';
const user = "Shahriar"
@Component({
  selector: 'app-root',
  imports: [LoginComponent,HeaderComponent,FooterComponent,ProfileComponent,CounterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'Project 1';
  name = user;
  x = 5
  y = 55

}
