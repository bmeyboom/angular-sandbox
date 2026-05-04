import { Component, signal, input, output } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home'; 

@Component({
  selector: 'app-root',
  imports: [Home],
  template: ` 
    <main> 
      <header class = "brand-name"> 
        <img class="brand-logo" src="favicon.ico" alt="logo" aria-hidden="true" />
      </header>
      <section class="content">
        <app-home />    
      </section> 
    </main>
  `,
})
export class App {
  title = 'homes'; 
}