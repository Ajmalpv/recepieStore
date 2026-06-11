import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { FooterComponent } from './footer/footer.component';
import { SavedrecipesComponent } from './savedrecipes/savedrecipes.component';
import { ProfileComponent } from './profile/profile.component';
import { RecipiesComponent } from './recipies/recipies.component';
import { ViewRecipesComponent } from './view-recipes/view-recipes.component';
import { PnfComponent } from './pnf/pnf.component';
import { adminAuthGuard } from './guards/admin-auth.guard';
import { userAuthGuard } from './guards/user-auth.guard';

export const routes: Routes = [

  // lazy load admin module
  {path:'admin',canActivate:[adminAuthGuard],loadChildren:()=>import('./module-admin/module-admin.module').then(m=>m.ModuleAdminModule)},
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'about', component: AboutComponent, title: 'About' },
  { path: 'contact', component: ContactComponent, title: 'Contact' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'register', component: RegisterComponent, title: 'Register' },
  { path: 'recipes', component: RecipiesComponent, title: 'Recipes' },
  {
    path: 'view-recipe/:id',canActivate:[userAuthGuard],
    component: ViewRecipesComponent,
    title: 'ViewRecipe',
  },
  {
    path: 'save-recipe',canActivate:[userAuthGuard],
    component: SavedrecipesComponent,
    title: 'SavedRecipe',
  },
  { path: 'profile',canActivate:[userAuthGuard], component: ProfileComponent, title: 'Profile' },
    { path: '**', component: PnfComponent, title: 'Page not found' },

];
