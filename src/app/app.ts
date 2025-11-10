import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task } from "./task/task";
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, PercentPipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Taskservice } from './taskservice';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Task,UpperCasePipe,LowerCasePipe,TitleCasePipe,DatePipe,CurrencyPipe,PercentPipe,DecimalPipe,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todolist');
  today:Date = new Date();
  price = 1234.56;
  percentage = 0.259;
  
  tasks: any[] = [];
  constructor(private taskService: Taskservice) {}
  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }


  addNewTask(){
    this.taskService.addTask('new Task')
  }
  removeTask(idx:number){
    this.taskService.deleteTask(idx)
  }
}
