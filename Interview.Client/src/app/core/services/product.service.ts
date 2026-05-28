import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface ProductItem {
  id?: number;
  productCode: string;
}

interface ApiResponse<T> {
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly httpClient = inject(HttpClient);
  private readonly productsApiUrl = 'http://localhost:5067/api/products';

  fetchProducts(): Observable<ProductItem[]> {
    return this.httpClient
      .get<ApiResponse<ProductItem[]>>(`${this.productsApiUrl}/list`)
      .pipe(map(this.mapApiResponse));
  }

  createProduct(product: ProductItem): Observable<ProductItem> {
    return this.httpClient
      .post<ApiResponse<ProductItem>>(this.productsApiUrl, product)
      .pipe(map(this.mapApiResponse));
  }

  removeProduct(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.productsApiUrl}/${id}`);
  }

  private readonly mapApiResponse = <T>(response: ApiResponse<T>): T => response.data;
}
