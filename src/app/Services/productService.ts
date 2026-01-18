import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Injectable, inject } from "@angular/core";
import { ProductAPIResponse, ProductCreateDto, ProductDataDto, ProductListData, ProductUpdateDto } from "../Models/product.models";



@Injectable({
    providedIn: 'root'
})

export class ProductService {
    private http = inject(HttpClient);
    private baseUrl = 'https://localhost:7035/api/products';


    createProduct(request: ProductCreateDto): Observable<ProductAPIResponse<ProductDataDto>> {
        return this.http.post<ProductAPIResponse<ProductDataDto>>(`${this.baseUrl}/create`, request);
    }

    getAllProducts(): Observable<ProductAPIResponse<ProductListData>> {
        return this.http.get<ProductAPIResponse<ProductListData>>(`${this.baseUrl}/getAll`);
    }

    getProductById(id: number): Observable<ProductAPIResponse<ProductDataDto>> {
        return this.http.get<ProductAPIResponse<ProductDataDto>>(`${this.baseUrl}/getById/${id}`);
    }

    updateProduct(id: number, request: ProductUpdateDto): Observable<ProductAPIResponse<ProductDataDto>> {
        return this.http.put<ProductAPIResponse<ProductDataDto>>(`${this.baseUrl}/update/${id}`, request);
    }

    deleteProduct(id: number): Observable<ProductAPIResponse<any>> {
        return this.http.delete<ProductAPIResponse<any>>(`${this.baseUrl}/delete/${id}`);
    }
}