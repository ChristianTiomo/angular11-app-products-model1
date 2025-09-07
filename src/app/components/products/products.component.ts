import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../model/product.model';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{
  products!: Product[]
  products$!: Observable<Product[]>
constructor (private productsService: ProductsService, private router: Router){}

  ngOnInit(): void {
    this.onGetAllProducts();
  }

  columns = ["ID", "Name", "Price", "Quantity", "Selected", "Available"]

  onGetAllProducts(){
    this.productsService.getAllProducts().subscribe(data=>{
      this.products= data
      console.log(this.products)
    },err=>{
       console.log(err)
    })

  }
// Il est possible d'utiliser directement products comme Observable
  onGetAllProductsObservable(){
this.products$=this.productsService.getAllProducts();
  }

  onGetSelectedProducts(){
    this.productsService.getSelectedProducts().subscribe(data=>{
      this.products= data
      console.log(this.products)
    })
  }

  onGetAvailableProducts(){
    this.productsService.getAvailableProducts().subscribe(data=>{
      this.products= data
      console.log(this.products)
    })
  }

  OnSelect(p:any){
    this.productsService.selectProducts(p).subscribe(data=>{
     // this.onGetAllProducts()
     p.selected=data.selected;
    })
  }

  onDeleteProduct(p:any){
    let v=confirm("Are you sure to delete this item?")
    if(v==true)
    this.productsService.deleteProduct(p).subscribe(data=>{
      this.onGetAllProducts();
    })
  }

  onEditProduct(p:any){
    this.router.navigateByUrl("/editProduct/"+p.id)
  }

  onSearchProducts(dataForm: any){
    console.log("Search Product",dataForm.keyword)
    this.productsService.searchProducts(dataForm.keyword).subscribe(data=>{
      this.products= data
      console.log(this.products)
    })
  }

  onNewProduct(){
     this.router.navigateByUrl("/newProduct")
  }
}
