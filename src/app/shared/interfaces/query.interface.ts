export interface QueryParams {
  page?: number; // página 0-based
  size?: number; // tamaño de página
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  global?: string;
  filters?: string; // JSON serializado
}
