import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  task="";
  taskList:{id:number, task:string}[] = [];
  
  addtask(){
    this.taskList.push({id:this.taskList.length + 1, task:this.task});
    this.task="";
  }

  deletetask(id:number){
    this.taskList = this.taskList.filter(task => task.id !== id);
  }
}
