import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css',
})
export class TodoComponent {
  task = '';
  fontSize = 20;

  tasklist: { id: number; name: string }[] = [];
  addTask() {
    this.tasklist.push({
      id: this.tasklist.length,
      name: this.task,
    });
    this.task = '';
  }
  removeTask(id: number) {
    this.tasklist = this.tasklist.filter((task) => task.id != id);
  }
  handleZoom(zoomType: boolean) {
    let val;

    val = this.fontSize * 0.1;

    this.fontSize = zoomType ? this.fontSize + val : this.fontSize - val;
  }
}
