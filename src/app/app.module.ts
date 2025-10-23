import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {HttpClientModule} from '@angular/common/http'
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './CommonComponents/navbar/navbar.component';
import { FooterComponent } from './CommonComponents/footer/footer.component';
import { WelcomeComponent } from './NavigatingComponents/welcome/welcome.component';
import { PageNotFoundComponent } from './NavigatingComponents/page-not-found/page-not-found.component';
import { ProductsComponent } from './NavigatingComponents/products/products.component';
import { RegisterComponent } from './NavigatingComponents/register/register.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductDetailsComponent } from './NavigatingComponents/product-details/product-details.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    WelcomeComponent,
    PageNotFoundComponent,
    ProductsComponent,
    RegisterComponent,
    ProductDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
