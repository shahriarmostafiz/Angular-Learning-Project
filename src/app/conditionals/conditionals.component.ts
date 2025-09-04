import { Component } from '@angular/core';

@Component({
  selector: 'app-conditionals',
  imports: [],
  templateUrl: './conditionals.component.html',
  styleUrl: './conditionals.component.css'
})
export class ConditionalsComponent {
  toggle=true
  togglePressed=0
  currentColor="white"
  handleToggle(){
    this.togglePressed++
    this.toggle=!this.toggle
  }
  handleColor(event:Event){
    this.currentColor = (event.target as HTMLInputElement).value

  }
}
