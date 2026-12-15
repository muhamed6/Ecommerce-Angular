import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { IProduct, IProductsResponse } from '../interfaces/iproduct';

@Service()
export class Products {
  private readonly _HttpClient = inject(HttpClient);

  getAllProducts(): Observable<IProductsResponse> {
    return this._HttpClient.get<IProductsResponse>(
      `${environment.baseUrl}/products`,
    );
  }

  getSpecificProduct(id: string): Observable<{ data: IProduct }> {
    return this._HttpClient.get<{ data: IProduct }>(
      `${environment.baseUrl}/products/${id}`,
    );
  }

}
