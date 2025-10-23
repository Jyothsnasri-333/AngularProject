import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from 'src/app/Services/products.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  formgroup!:FormGroup;
  constructor(private service:ProductsService,private fb:FormBuilder){
    this.formgroup=this.fb.group({
      productId:['',[Validators.required]],
      productName:['',[Validators.required],Validators.minLength(4),Validators.maxLength(20)],
      productAddress:['',[Validators.required],Validators.minLength(10),Validators.maxLength(20)],
      productRating:['',[Validators.required],Validators.min(1),Validators.max(5)],
      productPrice:['',[Validators.required],Validators.min(100),Validators.max(5000)],
    })
  }
  onSubmit(){
    if(this.formgroup.valid){
      this.service.AddProduct(this.formgroup.value).subscribe(()=>{
        alert("Successfully Inserted");
        this.formgroup.reset
      })
    }
    else{
      alert("Invalid Details, Check your Details");
    }
}
}
