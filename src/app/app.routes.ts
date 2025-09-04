import { UsersComponent } from './users/users.component';
import { NotFoundComponent } from './not-found.component';
import { Routes } from '@angular/router';
import { TodoComponent } from './todo/todo.component';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { CounterComponent } from './counter/counter.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { FormsComponent } from './forms/forms.component';

export const routes: Routes = [
  { path: 'todo', component: TodoComponent },
  { path: 'about', component: AboutComponent },
  { path: 'login', component: LoginComponent },
  { path: 'counter', component: CounterComponent },
  { path: 'users', component: UsersComponent },
  { path: 'user', component: UserDetailComponent },
  { path: 'form', component: FormsComponent },
  { path: '**', component: NotFoundComponent },
];
