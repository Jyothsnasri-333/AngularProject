import { Component } from '@angular/core';
import { Products } from 'src/app/Models/products';
import { ProductsService } from 'src/app/Services/products.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  product:Products[]=[];
constructor(private service:ProductsService){}
ngOnInit():void{
  this.service.getAll().subscribe(data=>this.product=data);
}
getProducts(){}
}
