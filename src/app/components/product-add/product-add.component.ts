import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-add',
  standalone: false,
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent implements OnInit{
  productFormGroup!: FormGroup
  submitted=false

  constructor(private fb:FormBuilder, private prodService: ProductsService, private router: Router){
    /*this.productFormGroup=this.fb.group({
      name:["",Validators.required],
      price:[0,Validators.required],
      quantity:[0,Validators.required],
      selected:[true,Validators.required],
      available:[true,Validators.required]
    })*/
  }

  get name() {
    return
    this.productFormGroup.get('name')
  }

  ngOnInit(): void {
    this.productFormGroup=this.fb.group({
      name:["",Validators.required],
      price:[0,Validators.required],
      quantity:[0,Validators.required],
      selected:[true,Validators.required],
      available:[true,Validators.required]
    })
    throw new Error('Method not implemented.');
  }

  onSaveProduct(){
    if(this.productFormGroup.valid){
      console.log('Form Submitted', this.productFormGroup.value)
    } else{
      console.log('Form Invalid')
    }
    this.prodService.saveProduct(this.productFormGroup.value).subscribe(data=>{
      let v=confirm("Success Saving Product")
      if(v==true)
        this.router.navigateByUrl("/products")
    });
    //this.prodService.getAllProducts();   
  }

}
