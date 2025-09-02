import { Component } from '@angular/core';
import { count } from 'rxjs';
import { EventsComponent } from '../events/events.component';

@Component({
  selector: 'counter',
  imports: [EventsComponent],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
  count=0;
  isDisabled=true
  
 handle_counter(operator:string="reset"){
  if (operator==="+"){
    this.count++
    this.isDisabled=false
  } else if(operator==="-"){
    if( this.count !==0){
      this.count--
      if (this.count==0){
        this.isDisabled=true
      }

      
    }else{
      this.isDisabled=true
      
    }
  }else{
    this.count = 0
  }
 }
}
