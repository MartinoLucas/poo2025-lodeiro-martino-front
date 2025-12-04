export interface ApiResponse<T> {
  code: number;
  message: string;
  body: T;
}
export interface PaginatedResponse<T> {
  content: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

//paginated api response
export interface PaginatedApiResponse<T> {
  code: number;
  message: string;
  body: PaginatedResponse<T>;
}
