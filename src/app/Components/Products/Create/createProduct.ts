import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ProductService } from '../../../Services/productService';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './createProduct.html',
  styleUrl: './createProduct.css'
})
export class CreateProduct implements OnInit {
  productForm!: FormGroup;
  errorMessage = '';
  successMessage = '';
  loading = false;
  protected readonly title = signal('CreateProduct');

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ){}

  ngOnInit(): void {
      this.productForm =this.fb.group({
        name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
        price: ['', [Validators.required, Validators.min(0.01), Validators.max(1000000)]],
        description: ['', Validators.maxLength(500)]
      });
  }

  onCreateProduct(): void {
    if(this.productForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      this.successMessage = '';

      this.productService.createProduct(this.productForm.value).subscribe({
        next: (response) => {
          this.loading = false;
          if(response.responseCode === '00') {
            this.successMessage = response.responseMessage;
            setTimeout(() => {
              this.router.navigate(['/products']);
            }, 2000)  
          } else {
            this.errorMessage = response.responseMessage;
            this.loading = false;
          }
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.error?.responseMessage || 'Product creation failed. Please try again.';
        }
      });
    }
  }
}