import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  template: `
    <p>
      header works!
    </p>
    <div class="header">
       <h1> Curso de Agosto</h1>
       <span> Hola desde header </span>
    </div>
  `,
  styles: `
  .header {
     background-color:yellow;
     color: black;
     padding :1rem;
   }

   `
})
export class Header {

}
