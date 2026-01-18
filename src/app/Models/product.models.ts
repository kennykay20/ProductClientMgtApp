
export interface ProductCreateDto {
    name: string;
    price: number;
    description?: string;
}

export interface ProductDataDto {
  id?: number;
  name: string;
  price: number;
  description?: string;
  dateCreated?: string;
  updatedAt?: string;
}

export interface ProductListData {
  data: ProductDataDto[];
}

export interface ProductAPIResponse<T> {
  responseCode: string;
  responseMessage: string;
  responseDetails: T | null;
}

export interface ProductUpdateDto {
  id: number;
  name: string;
  price: number;
  description?: string;
}