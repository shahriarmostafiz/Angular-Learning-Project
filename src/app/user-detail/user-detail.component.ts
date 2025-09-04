import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  imports: [],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
})
export class UserDetailComponent {
  constructor(private route: ActivatedRoute) {}
  userId: string | null = '';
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
  user: any = {};
  ngOnInit() {
    console.log('object');
    // this.userId = this.route.snapshot.paramMap.get('id');
    this.route.queryParams.subscribe((params) => {
      this.userId = params['id'];
    });
    console.log('userId', this.userId);
    this.user = this.all_users.find(
      (user) => user.id.toString() == this.userId
    );
  }
  // ngOnInit() {
  //   this.route.params.subscribe((param) => {
  //     this.userId = param['id'].toString();
  //     console.log(this.userId, 'id');
  //     this.user = this.all_users.find(
  //       (user) => user.id.toString() == this.userId
  //     );
  //   });
  // }

  // private route = inject(ActivatedRoute); // Injecting ActivatedRoute
  // userId = this.route.snapshot.paramMap.get('id'); // Access route param
}
