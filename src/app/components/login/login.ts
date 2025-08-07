import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  template: `
  <div>
  <form class="forma">
     <input type="email" placeholder="Escribe tu correo">
     <button type="button">Enviar datos </button>
  </form>
  </div>
    <p>
      login works!
    </p>
  `,
  styles: `
  .forma {
    background-color:orange;
    color:yellow;
  }
  `
})
export class Login {

}
