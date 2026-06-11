import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-recipies',
  standalone: true,
  imports: [HeaderComponent,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipies.component.html',
  styleUrl: './recipies.component.css',
})
export class RecipiesComponent {
  allRecipes: any = [];
  cuisineArray: any = [];
  mealTypeArray: any = [];
  dummyRecipe: any = [];

  // serach property
  searchKey:string=""
   p: number = 1

  constructor(private api: ApiService, private router: Router) {}
  ngOnInit() {
    this.getAllRecipes();
  }

  getAllRecipes() {
    this.api.getRecipesApi().subscribe((res: any) => {
      this.allRecipes = res;
      this.dummyRecipe = res;
      console.log(this.allRecipes);

      // cusine
      this.allRecipes.forEach((item: any) => {
        !this.cuisineArray.includes(item.cuisine) &&
          this.cuisineArray.push(item.cuisine);
      });
      console.log(this.cuisineArray);

      this.allRecipes.forEach((item: any) => {
        item.mealType.forEach((meal: string) => {
          !this.mealTypeArray.includes(meal) && this.mealTypeArray.push(meal);
        });
      });
      console.log(this.mealTypeArray);
    });
  }

  filterRecipe(key: string, value: string) {
    this.allRecipes = this.dummyRecipe.filter((item: any) =>
      item[key].includes(value)
    );
    console.log(this.allRecipes);
  }


  // check if the user login or not
  viewRecipe(id: string) {
    if (sessionStorage.getItem('token')) {
      this.router.navigateByUrl(`view-recipe/${id}`);
    } else {
      alert('Please Login...to get full access to recipes details');
    }
  }



}
