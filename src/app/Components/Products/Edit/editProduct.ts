import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ProductService } from '../../../Services/productService';
import { response } from 'express';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './editProduct.html',
  styleUrl: './editProduct.css'
})
export class EditProduct implements OnInit {
  productForm!: FormGroup;
  productId!: number;
  errorMessage = '';
  successMessage = '';
  loading = false;
  protected readonly title = signal('EditProduct');

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ){}

  ngOnInit(): void {
      this.productId = this.route.snapshot.params['id'];

      this.productForm = this.fb.group({
        name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
        price: ['', [Validators.required, Validators.min(0.01), Validators.max(1000000)]],
        description: ['', Validators.maxLength(500)]
      });

      this.loadProduct();
  }

  loadProduct(): void {
    this.loading = true;

    this.productService.getProductById(this.productId).subscribe({
      next: (response) => {
        this.loading = false;
        if(response.responseCode === '00' && response.responseDetails) {
          this.productForm.patchValue(response.responseDetails);
        } else {
          this.errorMessage = response.responseMessage;
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Failed to load product details.';
      }
    });
  }

  onEditSubmit(): void {
    if (this.productForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const updateData = {
        id: this.productId,
        ...this.productForm.value
      };

      this.productService.updateProduct(this.productId, updateData).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.responseCode === '00') {
            this.successMessage = response.responseMessage;
            setTimeout(() => {
              this.router.navigate(['/products', this.productId]);
            }, 2000);
          } else {
            this.errorMessage = response.responseMessage;
          }
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.error?.responseMessage || 'Failed to update product.';
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/products', this.productId]);
  }
}