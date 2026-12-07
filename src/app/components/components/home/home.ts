import { Component, inject, OnInit } from '@angular/core';
import { Products } from '../../../core/services/products';
import { IProduct, IProductsResponse } from '../../../core/interfaces/iproduct';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly _ProductService = inject(Products);
  productList: IProduct[] = [];

  ngOnInit(): void {
    this._ProductService.getAllProducts().subscribe({
      next: (res: IProductsResponse) => {
        console.log(res.data);
        this.productList = res.data;
      },
      error: (err: unknown) => {
        console.log(err);
      },
    });
  }
}
