import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../model/product.model';

@Component({
  selector: 'app-product-edit',
  standalone: false,
  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.css'
})
export class ProductEditComponent implements OnInit{
productId: any|null=null;
productFormGroup!: FormGroup
product!: Product;
  constructor(private activateRoute: ActivatedRoute, 
              private prodService: ProductsService,
              private fb:FormBuilder,
              private router:Router){
    this.productId=this.activateRoute.snapshot.params['id'];
     // this.activateRoute.paramMap.subscribe(params => {
        //  this.productId=params.get('id')});
  }
ngOnInit(): void {
  this.prodService.getProduct(this.productId).subscribe(
    data => {
      this.product = data;

      this.productFormGroup = this.fb.group({
        id: [this.product.id, Validators.required],
        name: [this.product.name, Validators.required],
        price: [this.product.price, Validators.required],
        quantity: [this.product.quantity, Validators.required],
        selected: [this.product.selected, Validators.required],
        available: [this.product.available, Validators.required],
      });
    },
    error => {
      console.log(error);
    }
  );
}


  onUpdateProduct(){
    this.prodService.updateProduct(this.productFormGroup.value).
       subscribe(data=>{
        let v=confirm("Success Product updated!")
        if(v==true)
          this.router.navigateByUrl("/products")
       })       
  }

}
