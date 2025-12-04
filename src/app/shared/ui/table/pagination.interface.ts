interface PageRequest {
  page: number;
  size: number;
  sortField: string;
  sortOrder: 'asc' | 'desc';
  global: string;
  filters: Record<string, any>;
}

interface PageResponse<T> {
  items: T[];
  total: number;
}
