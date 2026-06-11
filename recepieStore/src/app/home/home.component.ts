import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  allRecipes:any=[]
  feedback:any=[]

    constructor(private api:ApiService){}
      ngOnInit(){
        this.getAllRecipes()
        this.getAllFeedBack()
      }
  
      getAllRecipes(){
        this.api.getRecipesApi().subscribe((res:any)=>{
          this.allRecipes=res.slice(0,6)
  console.log(this.allRecipes);
  
        }
  
        )
      }

      // set admin appoved feedback
      getAllFeedBack(){
        this.api.getAllUpdatedFeedBackAPI().subscribe((res:any)=>{
          console.log(res);
          this.feedback=res
        })
      }
    }
  
  
  


