import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Products } from '../../../core/services/products';
import { IProduct, IProductsResponse } from '../../../core/interfaces/iproduct';
import { Subscription } from 'rxjs';
import { Categories, ICategoriesResponse } from '../../../core/services/categories';
import { ICategory } from '../../../core/interfaces/icategory';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CarouselModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit, OnDestroy {
  private readonly _ProductService = inject(Products);
  private readonly _CategoryService = inject(Categories);
 
  productList = signal<IProduct[]>([]);
  categoryList = signal<ICategory[]>([]);
  getAllProducts !: Subscription;
  getAllCategories !: Subscription;

 customOptionsMain: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    items: 1,
    nav: true
  }

  customOptionsCat: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: true,
    navSpeed: 700,
    navText: ['prev', 'next'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 6
      }
    },
    nav: true
  }

  ngOnInit(): void {
    this.getAllCategories = this._CategoryService.getAllCategories().subscribe({
      next: (res: ICategoriesResponse) => {
        console.log(res.data);
        this.categoryList.set(res.data);
      },
      error: (err: unknown) => {
        console.log(err);
      },
    }); 


    this.getAllProducts = this._ProductService.getAllProducts().subscribe({
      next: (res: IProductsResponse) => {
        this.productList.set(res.data);
      },
      error: (err: unknown) => {
        console.log(err);
      },
    });
  }

  ngOnDestroy(): void {
    // Unsubscribe observables
    this.getAllProducts?.unsubscribe();
    this.getAllCategories?.unsubscribe();
  }
}
