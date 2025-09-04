import { Component } from '@angular/core';

@Component({
  selector: 'app-loops',
  imports: [],
  templateUrl: './loops.component.html',
  styleUrl: './loops.component.css',
})
export class LoopsComponent {
  students = [
    { id: 1, name: 'Aarav Khan', marks: 85, parentsNumber: '01711223344' },
    { id: 2, name: 'Meera Das', marks: 92, parentsNumber: '01822334455' },
    { id: 3, name: 'Rohan Ahmed', marks: 76, parentsNumber: '01933445566' },
    { id: 4, name: 'Priya Saha', marks: 88, parentsNumber: '01644556677' },
    { id: 5, name: 'Kabir Hossain', marks: 95, parentsNumber: '01755667788' },
    { id: 6, name: 'Nadia Rahman', marks: 81, parentsNumber: '01566778899' },
    { id: 7, name: 'Hasibul Islam', marks: 69, parentsNumber: '01477889900' },
  ];

  imageUrls = [
    'https://picsum.photos/200/200',
    'https://picsum.photos/300/200',
    'https://picsum.photos/400/200',
    'https://picsum.photos/500/200',
    'https://picsum.photos/600/200',
  ];
  // parentsNumber = ""
  getParentsNumber(phn: string) {
    alert(`Parents Number is ${phn}`);
  }
}
