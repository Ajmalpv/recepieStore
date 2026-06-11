import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from '../header/header.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-savedrecipes',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './savedrecipes.component.html',
  styleUrl: './savedrecipes.component.css',
})
export class SavedrecipesComponent {
  savedRecipe: any = [];
  constructor(private api: ApiService, private router: Router) {}
  ngOnInit() {
    this.getSavedRecipe();
  }

  getSavedRecipe() {
    this.api.geSavedRecipeAPI().subscribe({
      next: (res: any) => {
        console.log(res); //Array(3)0: {_id: '69672475b648d3a4c7739bde', recipeId: '696085a6c9a03f0f6110d228', name: 'Chocolate Chip Cookies', image: 'https://cdn.dummyjson.com/recipe-images/3.webp', userId: '69647e5858111fd9d8262408', …}1: {_id: '6967284eb648d3a4c7739bf4', recipeId: '696085a6c9a03f0f6110d233', name: 'Chapli Kebabs', image: 'https://cdn.dummyjson.com/recipe-images/14.webp', userId: '69647e5858111fd9d8262408', …}2: {_id: '696729b25066a8050f8a5e92', recipeId: '696085a6c9a03f0f6110d234', name: 'Saag (Spinach) with Makki di Roti', image: 'https://cdn.dummyjson.com/recipe-images/15.webp', userId: '69647e5858111fd9d8262408', …}length: 3[[Prototype]]: Array(0)
        this.savedRecipe = res;
        console.log(this.savedRecipe);
      },
      error: (reason: any) => {
        console.log(reason);
      },
    });
  }

  deleteRecipe(id: any) {
    this.api.deleteSavedRecipeAPI(id).subscribe((res: any) => {
      console.log(res);
      alert('delted successfull');
      this.getSavedRecipe();
    });
  }
}
