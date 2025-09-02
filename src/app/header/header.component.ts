import { Component } from '@angular/core';

let counterIniti=0
@Component({
  selector: 'Header-Component',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  counter=counterIniti;
  handle_search(){
    console.log("Searching in the header")
    // alert("header was clicked")
    // counterIniti++
    this.counter++ 

  }
}
