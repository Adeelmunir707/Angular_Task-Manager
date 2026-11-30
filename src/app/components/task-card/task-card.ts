import { Component, Input, Output, EventEmitter, OnInit} from '@angular/core';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})

export class TaskCard implements OnInit {

  @Input() task!: {
    id: number;
    title: string;
    completed: boolean;
  };

  @Output() deleteTask = new EventEmitter<number>();
  @Output() completeTask = new EventEmitter<number>();

  ngOnInit() {
    console.log('Task Card Initialized');
    console.log('Current Task:', this.task);
  }

  onDelete() {
    this.deleteTask.emit(this.task.id);
  }

  onComplete() {
    this.completeTask.emit(this.task.id);
  }

}