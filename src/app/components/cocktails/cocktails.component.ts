import {Component, computed, effect, signal} from '@angular/core';
import { CocktailDetailsComponent } from './components/cocktail-details.component';
import {CocktailsListComponent} from './components/cocktail-list.component';
import {Cocktail} from '../../shared/interfaces';
import {cocktails} from '../../shared/data';

@Component({
  selector: 'app-cocktails',
  imports: [CocktailsListComponent, CocktailDetailsComponent],
  template: `
    <app-cocktails-list (selectCocktail)="selectCocktail($event)"
                        [cocktails]="cocktails()"
                        [selectedCocktailName]="selectedCocktailName()"
                        class="w-half card xs-w-full" />
    <app-cocktail-details [cocktail]="selectedCocktail()" class="w-half card xs-w-full" />
  `,
  styles: `
    :host {
      display: flex;
      gap:24px;
      padding: 24px;
      @media screen and (max-width: 820px) {
        flex-direction: column;
      }
    }

  `,
})
export class CocktailsComponent {
  cocktails = signal<Cocktail[]>(cocktails); //liste de cocktails depuis les data
  selectedCocktail = signal<Cocktail>(this.cocktails()[0]); //initialise le premier cocktail de la liste
  selectedCocktailName = computed(() => this.selectedCocktail().name);

  selectCocktail(cocktailName: string) {
    const newCocktail = this.cocktails().find(({ name }) => name === cocktailName);
    if (newCocktail) {
      this.selectedCocktail.set(newCocktail);
    }
  }

  constructor() {
    effect(() => {
      console.log(this.selectedCocktail);
    });
  }

}
