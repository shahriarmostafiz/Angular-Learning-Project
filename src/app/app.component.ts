import { LoopsComponent } from './loops/loops.component';
import { Component } from '@angular/core';
import { LoginComponent } from './login/login.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ProfileComponent } from './profile/profile.component';
import { CounterComponent } from './counter/counter.component';
import { ConditionalsComponent } from './conditionals/conditionals.component';
import { TodoComponent } from './todo/todo.component';
import { RouterLink, RouterOutlet } from '@angular/router';
// import { RouterOutlet } from '@angular/router';
const user = 'Shahriar';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,

    // LoopsComponent,
    HeaderComponent,
    FooterComponent,
    // ProfileComponent,
    // CounterComponent,
    // ConditionalsComponent,
    // TodoComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Project 1';
  name = user;
  x = 5;
  y = 55;
}
