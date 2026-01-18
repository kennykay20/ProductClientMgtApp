import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ProductDataDto, ProductListData } from '../../../Models/product.models';
import { ProductService } from '../../../Services/productService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './productList.html',
  styleUrl: './productList.css'
})
export class ProductList implements OnInit {

  private productService = inject(ProductService);
  private router = inject(Router);

  products: any[] = [];
  loading = false;
  errorMessage = '';
  protected readonly title = signal('ProductList');

  

  ngOnInit(): void {
      this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getAllProducts().subscribe({
      next: (response) => {
        console.log("product list ", response);
        this.loading = false;
        if(response.responseCode === '00' && response.responseDetails) {
          this.products = response.responseDetails.data;
          console.log("products data ", this.products);
        } else {
          this.errorMessage = response.responseMessage;
        }
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Failed to load products.';
      }
    });
  }

  viewProduct(productId: number): void {
    this.router.navigate(['/products', productId]);
  }

  editProduct(productId: number): void {
    this.router.navigate(['/products/edit', productId]);
  }

  deleteProduct(productId: number): void {
    // Implement delete functionality as needed
    if(confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(productId).subscribe({
        next: (response) => {
          if(response.responseCode === '00') {
            this.loadProducts();
          } else {
            this.errorMessage = response.responseMessage;
          }
        },
        error: (error) => {
          this.errorMessage = 'Failed to delete product.';
        }
      });
    }
  }
}
