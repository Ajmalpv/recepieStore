import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  server_url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}
  addTestimonyAPI(reqBody: any) {
    return this.http.post(`${this.server_url}/addfeedback`, reqBody);
  }
  // get all recipes
  getRecipesApi() {
    return this.http.get(`${this.server_url}/allrecipes`);
  }

  // register
  registerApi(reqBody: any) {
    return this.http.post(`${this.server_url}/register`, reqBody);
  }

  loginApi(reqBody: any) {
    return this.http.post(`${this.server_url}/login`, reqBody);
  }

  // header function
  appendToken() {
    let headers = new HttpHeaders();
    const token = sessionStorage.getItem('token');
    headers = headers.append('Authorization', `Bearer ${token}`);
    return { headers };
  }
  // view recipe
  viewRecipeAPI(id: string) {
    return this.http.get(
      `${this.server_url}/view-recipes/${id}`,
      this.appendToken(),
    );
  }

  // get relate recipe
  getRelatedRecipeAPI(cuisine: string) {
    return this.http.get(
      `${this.server_url}/related-recipe?cuisine=${cuisine}`,
      this.appendToken(),
    );
  }

  // savedRecipe
  savedRecipeAPI(id: string, reqBody: any) {
    return this.http.post(
      `${this.server_url}/saved-recipe/${id}`,
      reqBody,
      this.appendToken(),
    );
  }

  // get savedrecipe
  geSavedRecipeAPI() {
    return this.http.get(
      `${this.server_url}/get-saved-recipe`,
      this.appendToken(),
    );
  }

  // delete saveRecipe
  deleteSavedRecipeAPI(id: string) {
    return this.http.delete(
      `${this.server_url}/delete-saverecipe/${id}`,
      this.appendToken(),
    );
  }

  // download recipe
  downloadRecipeAPI(id: string, reqBody: any) {
    return this.http.post(
      `${this.server_url}/download-recipe/${id}`,
      reqBody,
      this.appendToken(),
    );
  }

  getDownloadRecipeApi() {
    return this.http.get(
      `${this.server_url}/get-download-recipe`,
      this.appendToken(),
    );
  }

  // profile
  ProfileUpdateAPI(reqBody: any) {
    return this.http.put(
      `${this.server_url}/user-profile`,
      reqBody,
      this.appendToken(),
    );
  }

  getAllUsersAPI() {
    return this.http.get(`${this.server_url}/getall-users`, this.appendToken());
  }

  getAllDownloadAPI() {
    return this.http.get(
      `${this.server_url}/getAll-download-recipe`,
      this.appendToken(),
    );
  }

  getAllFeedbackAPI() {
    return this.http.get(
      `${this.server_url}/getAll-feedback`,
      this.appendToken(),
    );
  }

  updateFeedbackstatusAPI(id: string, status: string) {
    return this.http.get(
      `${this.server_url}/status-updated/${id}?status=${status}`,
      this.appendToken(),
    );
  }

  getAllUpdatedFeedBackAPI() {
    return this.http.get(`${this.server_url}/get-statusAppoved`);
  }
  // get all recipes in admin
  getAllRecipesAdminAPI() {
    return this.http.get(`${this.server_url}/allrecipes`, this.appendToken());
  }

  // add recipe at admin
  RecipeAddByAdminAPI( reqBody: any) {
    return this.http.post(
      `${this.server_url}/add-newRecipe`,
      reqBody,
      this.appendToken(),
    );
  }

  RecipeEditingByAdminAPI(id:string,reqBody:any){
     return this.http.put(
      `${this.server_url}/edit-Recipe/${id}`,
      reqBody,
      this.appendToken(),
    );
  }

  
 deleteRecipeByAdminAPI(id:string){
     return this.http.delete(`${this.server_url}/delete-Recipe/${id}`,this.appendToken());
  }

  getChartData(){
      this.getAllDownloadAPI().subscribe((res: any) => {
     
        
        let downloadArrayList:any=[]
      let output :any= {};
      res.forEach((item: any) => {
        if (output.hasOwnProperty(item.recipeCuisine))
           {
          output[item.recipeCuisine] += item.count;
        }
        else{
          output[item.recipeCuisine]=item.count
        }
      });
      console.log(output); //{Pakistani: 2, Italian: 1, Asian: 2}
      for(let cuisine in output){
        downloadArrayList.push({name:cuisine,y:output[cuisine]})
      }
      console.log(downloadArrayList); //(3) [{…}, {…}, {…}]
      
      localStorage.setItem('chart',JSON.stringify(downloadArrayList))
    });

  }

}
