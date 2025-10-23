import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './NavigatingComponents/welcome/welcome.component';
import { ProductsComponent } from './NavigatingComponents/products/products.component';
import { PageNotFoundComponent } from './NavigatingComponents/page-not-found/page-not-found.component';
import { ProductDetailsComponent } from './NavigatingComponents/product-details/product-details.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:'Products',component:ProductsComponent},
  {path:'ProductDetail/:productId',component:ProductDetailsComponent},
  {path:'**',component:PageNotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
