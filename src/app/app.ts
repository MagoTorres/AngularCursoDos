import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Login } from './components/login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header,Login],
  template: `
    <app-header/>
    <h1>Welcome to {{ title() }}!</h1>
    <app-login>
    <router-outlet />
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('angularCursoDos');
}
