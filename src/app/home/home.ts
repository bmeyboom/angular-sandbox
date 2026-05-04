import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousingLocationInfo } from '../housinglocation';
import { Housing } from '../housing'
@Component({
  selector: 'app-home',
  template: `
    <section class="result">
      <form>
        <input type="text" placeholder="Filter by city" />
        <button class="primary" type="button">Search</button>
      </form>
    </section>
    <section class="results">
        @for (housingLocation of housingLocationList; track $index) {
          <app-housing-location [housingLocation]="housingLocation" />
        }
    </section>
  `,
  imports: [HousingLocation],
  styleUrls: ['./home.css'],
})
export class Home {
  readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  
  housingLocationList: HousingLocationInfo[] = [];
  housingService: Housing = inject(Housing); 

  constructor() {
    this.housingLocationList = this.housingService.getAllHousingLocations();
  }
}