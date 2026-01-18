import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ProductDataDto } from '../../../Models/product.models';
import { ProductService } from '../../../Services/productService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './productDetail.html',
  styleUrl: './productDetail.css'
})
export class ProductDetail implements OnInit {
  product: ProductDataDto | null = null;
  loading = false;
  errorMessage = '';

  protected readonly title = signal('ProductDetail');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ){}

  ngOnInit(): void {
      const id = this.route.snapshot.params['id'];
      this.loadProduct(id);
  }

  loadProduct(productId: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProductById(productId).subscribe({
      next: (response) => {
        this.loading = false;
        if(response.responseCode === '00' && response.responseDetails) {
          this.product = response.responseDetails;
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

  goBack(): void {
    this.router.navigate(['/product/list']);
  }

  editProduct(): void {
    if (this.product?.id) {
      this.router.navigate(['/products/edit', this.product.id]);
    }
  }
}