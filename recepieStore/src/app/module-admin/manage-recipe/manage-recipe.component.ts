import { Component, Input } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { recipeModel } from '../model/recipeModel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipe',
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css',
})
export class ManageRecipeComponent {
  // propert for storing id
  @Input() id: string = '';

  cuisineArray: any = [];
  mealTypeArray: any = [];
  ingredientsArray: any = [];
  instructionsArray: any = [];

  // mealtype store
  mealArray: any = [];

  recipeDetails: recipeModel = {};

  constructor(
    private api: ApiService,
    private router: Router,
  ) {}
  ngOnInit() {
    console.log(this.id);

    this.getAllRecipes();
  }

  getAllRecipes() {
    this.api.getRecipesApi().subscribe((res: any) => {
      // if id exits edit logic
      if (this.id) {
        this.recipeDetails = res.find((item: any) => item._id == this.id);
        this.ingredientsArray = this.recipeDetails.ingredients;  //! is used 
        this.instructionsArray = this.recipeDetails.instructions;
        this.mealArray = this.recipeDetails.mealType;
      }

      // cusine
      res.forEach((item: any) => {
        !this.cuisineArray.includes(item.cuisine) &&
          this.cuisineArray.push(item.cuisine);
      });
      console.log(this.cuisineArray);

      res.forEach((item: any) => {
        item.mealType.forEach((meal: string) => {
          !this.mealTypeArray.includes(meal) && this.mealTypeArray.push(meal);
        });
      });
      console.log(this.mealTypeArray);
    });
  }

  addIngredients(inputTag: any) {
    if (inputTag.value) {
      this.ingredientsArray?.push(inputTag.value);

      inputTag.value = '';
      console.log(this.ingredientsArray);
    }
  }

  addInstructions(inputTag: any) {
    if (inputTag.value) {
      this.instructionsArray?.push(inputTag.value);

      inputTag.value = '';
      console.log(this.instructionsArray);
    }
  }

  removeIngredient(ing: string) {
    this.ingredientsArray = this.ingredientsArray.filter(
      (item: string) => item != ing,
    );
  }

  removeInstructions(ing: string) {
    this.instructionsArray = this.instructionsArray.filter(
      (item: string) => item != ing,
    );
  }

  addMealType(event: any) {
    if (event.target.checked) {
      !this.mealArray.includes(event.target.name) &&
        this.mealArray.push(event.target.name);
    } else {
      this.mealArray = this.mealArray.filter(
        (meal: string) => meal != event.target.name,
      );
    }
    console.log(this.mealArray);
  }

  // remove meal type
  removeMealType(meal: string) {
    this.mealArray = this.mealArray.filter((item: string) => item != meal);
  }

  addRecipe() {
    this.recipeDetails.ingredients = this.ingredientsArray;
    this.recipeDetails.instructions = this.instructionsArray;
    this.recipeDetails.mealType = this.mealArray;
    console.log(this.recipeDetails);

    // destructed all the keys
    const {
      name,
      instructions,
      ingredients,
      prepTimeMinutes,
      cookTimeMinutes,
      servings,
      difficulty,
      cuisine,
      caloriesPerServing,
      image,
      mealType,
    } = this.recipeDetails;

    if (
      name &&
      ingredients!.length > 0 &&
      instructions!.length > 0 &&
      prepTimeMinutes &&
      cookTimeMinutes &&
      servings &&
      difficulty &&
      cuisine &&
      caloriesPerServing &&
      image &&
      mealType!.length > 0
    ) {
      this.api.RecipeAddByAdminAPI(this.recipeDetails).subscribe({
        next: (res: any) => {
          alert('Recipe added successfully ');
          this.recipeDetails = {};
          this.ingredientsArray = [];
          this.instructionsArray = [];
          this.mealArray = [];
          this.router.navigateByUrl('/admin/recipelist');
        },
        error: (reason: any) => {
          console.error(reason);
          alert(reason.error || 'Something went wrong');
        },
      });
    } else {
      alert('Please fill all recipe details completely');
    }
  }

  updateRecipe() {
    this.recipeDetails.ingredients = this.ingredientsArray;
    this.recipeDetails.instructions = this.instructionsArray;
    this.recipeDetails.mealType = this.mealArray;
    console.log(this.recipeDetails);

    // destructed all the keys
    const {
      name,
      instructions,
      ingredients,
      prepTimeMinutes,
      cookTimeMinutes,
      servings,
      difficulty,
      cuisine,
      caloriesPerServing,
      image,
      mealType,
    } = this.recipeDetails;

    if (
      name &&
      ingredients!.length > 0 &&
      instructions!.length > 0 &&
      prepTimeMinutes &&
      cookTimeMinutes &&
      servings &&
      difficulty &&
      cuisine &&
      caloriesPerServing &&
      image &&
      mealType!.length > 0
    ) {
      this.api
        .RecipeEditingByAdminAPI(this.id, this.recipeDetails)
        .subscribe((res: any) => {
          alert('recipe added successfull');
          this.recipeDetails = {};
          this.ingredientsArray = [];
          this.instructionsArray = [];
          this.mealArray = [];
          this.router.navigateByUrl('/admin/recipelist');
        });
    } else {
      alert('Please fill all recipe details completely');
    }
  }
}
