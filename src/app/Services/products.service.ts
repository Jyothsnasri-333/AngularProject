import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../Models/products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
private url="http://localhost:8085/API/V1/GetAllProducts"
private baseUrl="http://localhost:8085/API/V1/Product"
private basurl="http://localhost:8085/API/V1/Products"
  constructor(private http:HttpClient) { }
  getAll():Observable<Products[]>{
    return this.http.get<Products[]>(`${this.url}`)
  }
  AddProduct(user:Products):Observable<Products>{
    return this.http.post<Products>(`${this.baseUrl}`,user)
  }
  AddProducts(users:Products):Observable<Products[]>{
    return this.http.post<Products[]>(`${this.basurl}`,users)
  }
}
