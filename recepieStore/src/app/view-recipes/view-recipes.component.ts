import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ApiService } from '../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';

@Component({
  selector: 'app-view-recipes',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './view-recipes.component.html',
  styleUrl: './view-recipes.component.css',
})
export class ViewRecipesComponent {
  // id store property
  recipeId: string = '';
  recipeDetails: any = [];
  relatedRecipe: any = [];

  constructor(
    private ar: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.ar.params.subscribe((res: any) => {
      console.log(res); //{id: '696085a6c9a03f0f6110d228'}
      this.recipeId = res.id;
      this.viewRecipe();
    });
  }
  viewRecipe() {
    this.api.viewRecipeAPI(this.recipeId).subscribe((res: any) => {
      console.log(res); //{_id: '696085a6c9a03f0f6110d228', id: 3, name: 'Chocolate Chip Cookies', ingredients: Array(9), instructions: Array(8), …}

      this.recipeDetails = res;
      this.getRelatedRecipe(res.cuisine);
    });
  }

  getRelatedRecipe(cuisine: string) {
    this.api.getRelatedRecipeAPI(cuisine).subscribe((res: any) => {
      console.log(res);
      if (res.length > 1) {
        this.relatedRecipe = res.filter((item:any)=>item._id!=this.recipeId);
      }
    });
  }

  savedRecipe() {
    this.api.savedRecipeAPI(this.recipeId, this.recipeDetails).subscribe({
      next: (res: any) => {
        console.log(res);
        alert('Recipe added to your collectiom');
        this.router.navigateByUrl('/save-recipe');
      },
      error: (reason: any) => {
        alert(reason.error);
        console.log(reason);
      },
    });
  }

  // function for pdf
  generatePDf() {
    const pdf = new jsPDF();
    pdf.setFontSize(16);
    pdf.setTextColor('red');
    pdf.text(this.recipeDetails.name, 10, 10);
    pdf.setFontSize(12);
    pdf.setTextColor('black');
    pdf.text(`Cusinie,${this.recipeDetails.cuisine}`, 10, 20);
    pdf.text(`Servings,${this.recipeDetails.servings}`, 10, 25);
    pdf.text(`Mode of Cooking,${this.recipeDetails.difficulty}`, 10, 30);
    pdf.text(
      `Total Prepartion Time,${this.recipeDetails.prepTimeMinutes}`,10,35);
    pdf.text(
      `Total Cooking Time,${this.recipeDetails.cookTimeMinutes}`,10,40);
    pdf.text(`Total Caloria  Time,${this.recipeDetails.caloriesPerServing}`,10,45);

    let head = [['Ingredients Needed', 'Cooking Instructions']];
    let body = [];
    body.push([
      this.recipeDetails.ingredients,
      this.recipeDetails.instructions,
    ]);
    autoTable(pdf, { head, body, startY: 50 });
    pdf.output('dataurlnewwindow');
    pdf.save('download-recipe.pdf');
  }


  // // download recipe
downloadRecipe(){
  this.api.downloadRecipeAPI(this.recipeId,this.recipeDetails).subscribe((res:any)=>{
    console.log(res);
    this.generatePDf()
    this.api.getChartData()
    
  })
 
}

}
