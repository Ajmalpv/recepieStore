import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css',
})
export class RecipeListComponent {
  recipelist: any = [];
  dummyRecipe: any = [];
  searchKey: string = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.getAllrecipes();
  }

  getAllrecipes() {
    this.api.getAllRecipesAdminAPI().subscribe((res: any) => {
      console.log(res);
      this.recipelist = res;
      this.dummyRecipe = res;
    });
  }
  searchrecipe(key: string, value: string) {
    this.getAllrecipes = this.dummyRecipe.filter((item: any) =>
      item[key].includes(value),
    );
    console.log(this.getAllrecipes);
  }

  deleteRecipe(id: string) {
    this.api.deleteRecipeByAdminAPI(id).subscribe((res: any) => {
      console.log(res);
      this.getAllrecipes();
    });
  }
}
