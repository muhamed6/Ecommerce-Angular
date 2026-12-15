import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { ICategory } from '../interfaces/icategory';

export interface ICategoriesResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: ICategory[];
}

@Service()
export class Categories {
  private readonly _HttpClient = inject(HttpClient);

  getAllCategories(): Observable<ICategoriesResponse> {
    return this._HttpClient.get<ICategoriesResponse>(
      `${environment.baseUrl}/categories`,
    );
  }

  getSpecificCategory(id: string): Observable<{ data: ICategory }> {
    return this._HttpClient.get<{ data: ICategory }>(
      `${environment.baseUrl}/categories/${id}`,
    );
  }
}
