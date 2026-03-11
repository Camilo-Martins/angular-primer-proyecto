import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('Mi pequeña app');
  subtitle = signal('!Ya contador!');

  users: string[] = ['Juan', 'Diego', 'Pepe', 'Laura'];
  visible: boolean = false;
  counter: number = 0;

  ngOnInit(): void {
    this.counter = parseInt(sessionStorage.getItem('counter')!) || 0;
  }

  setVisible(): void {
    this.visible = this.visible ? false : true;
  }

  setCounter(event: number): void {
    this.counter = event;
  }
}
