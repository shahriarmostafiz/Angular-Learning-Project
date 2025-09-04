import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [DatePipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  all_users = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice.johnson@example.com',
      joined: '2025-01-15',
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob.smith@example.com',
      joined: '2025-02-10',
    },
    {
      id: 3,
      name: 'Charlie Brown',
      email: 'charlie.brown@example.com',
      joined: '2025-03-05',
    },
    {
      id: 4,
      name: 'Diana Miller',
      email: 'diana.miller@example.com',
      joined: '2025-04-22',
    },
    {
      id: 5,
      name: 'Ethan Wilson',
      email: 'ethan.wilson@example.com',
      joined: '2025-05-30',
    },
  ];
  constructor(private router: Router) {}
  viewProfile(id: number) {
    console.log(id);
    this.router.navigate(['user'], { queryParams: { id: id } });
  }
}
