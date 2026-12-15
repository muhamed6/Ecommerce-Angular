import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../core/services/products';
import { IProduct } from '../../core/interfaces/iproduct';

@Component({
  imports: [],
  selector: 'app-details',
  styleUrl: './details.scss',
  templateUrl: './details.html',
})
export class Details implements OnInit {
  private readonly _ActivatedRoute = inject(ActivatedRoute);
  private readonly _ProductsService = inject(Products);

  detailsProduct = signal<IProduct | null>(null);
  detailsError = signal(false);

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe({
      next: (params) => {
        const id = params.get('id');
        if (!id) {
          return;
        }

        this.detailsProduct.set(null);
        this.detailsError.set(false);

        this._ProductsService.getSpecificProduct(id).subscribe({
          next: (response) => {
            this.detailsProduct.set(response.data);
          },
          error: (error: unknown) => {
            console.error('Error retrieving product:', error);
            this.detailsError.set(true);
          },
        });
      },
      error: (error: unknown) => {
        console.error('Error retrieving product ID:', error);
        this.detailsError.set(true);
      },
    });
  }

  addToCart(product: IProduct): void {
    console.log('Add to cart:', product);
  }
}
