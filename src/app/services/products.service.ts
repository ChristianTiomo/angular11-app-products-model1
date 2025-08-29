import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Product } from '../model/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http: HttpClient) { }

  host: string = environment.url
  //let host = "http://localhost:3000"

  getAllProducts(): Observable<Product[]> { 
    return this.http.get<Product[]>(this.host + "/produits");
  }
  getSelectedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + "/produits?selected=true");
  }
  getAvailableProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + "/produits?available=true");
  }
  searchProducts(keyword:string){
    return this.http.get<Product[]>(this.host + "/produits?name_like="+keyword);
  }
  selectProducts(product:Product){
    product.selected=!product.selected
    //return this.http.put<Product[]>(this.host + "/produits/"+product.id,product);
    return this.http.put<Product>(this.host + "/produits/"+product.id,product);
  }
  deleteProduct(product:Product){
    //return this.http.put<Product[]>(this.host + "/produits/"+product.id,product);
    return this.http.delete<Product>(this.host + "/produits/"+product.id);
  }
  saveProduct(product:Product){
    return this.http.post<Product>(this.host + "/produits",product);
  }
  getProduct(id:any): Observable<Product> {
    return this.http.get<Product>(this.host + "/produits/"+id);
  }
  updateProduct(product:Product): Observable<Product> {
    return this.http.put<Product>(this.host + "/produits/"+product.id,product);
  }
}
