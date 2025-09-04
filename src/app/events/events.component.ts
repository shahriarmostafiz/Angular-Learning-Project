import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-events',
  imports: [FormsModule],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent {
  name=""
  email=""

    setName(event:any){
      
      //  this.name=(event.target as HTMLInputElement).value
      this.name=event
      console.log(this.name)
    }
    setEmail(event:Event){
      this.email=(event.target as HTMLInputElement).value
    }
    setNamebyButton(val:string){
      this.name=val
    }
    setEmailbyButton(val:string){
      this.email=val
    }
    generate(type:string){
      if (type=="name"){
        this.name="John Doe"
      }
      else{
        this.email="john@example.com"
      }
    }
}
