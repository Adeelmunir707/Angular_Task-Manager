import { Component } from '@angular/core';

import { Header } from './components/header/header';

import { TaskCard } from './components/task-card/task-card';
import { Sidebar } from './components/sidebar/sidebar';

@Component({
  selector: 'app-root',

  imports: [Header, TaskCard, Sidebar],

  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  tasks = [
    {
      id: 1,
      title: 'Learn Angular Components',
      completed: true
    },
    {
      id: 2,
      title: 'Learn Angular Services',
      completed: false
    },
    {
      id: 3,
      title: 'Learn Angular Routing',
      completed: false
    }
  ];

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  deleteTask(id: number) {

    this.tasks = this.tasks.filter(
      task => task.id !== id
    );
  }
}