import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

let counterIniti = 0;
@Component({
  selector: 'Header-Component',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  counter = counterIniti;
  handle_search() {
    console.log('Searching in the header');
    // alert("header was clicked")
    // counterIniti++
    this.counter++;
  }
}
