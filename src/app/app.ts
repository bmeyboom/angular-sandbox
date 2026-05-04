import { Component, signal, input, output } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Home } from './home/home'; 


@Component({
  selector: 'app-root',
  imports: [Home, RouterLink, RouterOutlet],
  template: ` 
    <main> 
      <a [routerLink]="['/']">
        <header class = "brand-name"> 
          <img class="brand-logo" src="favicon.ico" alt="logo" aria-hidden="true" />
        </header>
      </a>
      <section class="content">
        <router-outlet />    
      </section> 
    </main>
  `,
})
export class App {
  title = 'homes'; 
}