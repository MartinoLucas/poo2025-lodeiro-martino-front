import { TableColumn, ValidationResult } from './table.interfaces';

export class TableUtils {
  /**
   * Obtiene el valor de un campo anidado usando dot notation
   */
  static getFieldValue(object: any, path: string): any {
    return path.split('.').reduce((obj, key) => obj?.[key], object);
  }

  /**
   * Valida un campo según las reglas definidas
   */
  static validateField(value: any, column: TableColumn): ValidationResult {
    if (column.required && (!value || value === '')) {
      return { valid: false, error: `${column.header} es requerido` };
    }

    if (column.validator) {
      return column.validator(value);
    }

    return { valid: true };
  }

  /**
   * Convierte datos a formato CSV
   */
  static convertToCSV(data: any[], columns: TableColumn[]): string {
    if (!data.length) return '';

    const headers = columns.map((col) => col.header);
    const csvContent = [
      headers.join(','),
      ...data.map((row) =>
        columns
          .map((col) => {
            const value = this.getFieldValue(row, col.field) || '';
            return `"${value.toString().replace(/"/g, '""')}"`;
          })
          .join(',')
      ),
    ].join('\n');

    return csvContent;
  }

  /**
   * Descarga un archivo CSV
   */
  static downloadCSV(csv: string, filename: string = 'export.csv') {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');

    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }

  /**
   * Filtra datos para exportación
   */
  static prepareExportData(
    data: any[],
    columns: TableColumn[],
    selectedItems?: any[],
    selectedOnly: boolean = false
  ): any[] {
    const dataToExport = selectedOnly && selectedItems?.length ? selectedItems : data;

    return dataToExport.map((row) => {
      const exportRow: any = {};
      columns.forEach((col) => {
        if (col.type !== 'custom') {
          // Excluir columnas personalizadas de la exportación
          exportRow[col.header] = this.getFieldValue(row, col.field);
        }
      });
      return exportRow;
    });
  }

  /**
   * Genera nombre de archivo único
   */
  static generateFilename(prefix: string = 'export', extension: string = 'csv'): string {
    const date = new Date();
    const timestamp = date.toISOString().slice(0, 19).replace(/:/g, '-');
    return `${prefix}_${timestamp}.${extension}`;
  }

  /**
   * Formatea valor según el tipo de columna
   */
  static formatCellValue(value: any, column: TableColumn): string {
    if (value === null || value === undefined) return '';

    switch (column.type) {
      case 'date':
        if (value instanceof Date) {
          return value.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          });
        }
        return value.toString();

      case 'currency':
        if (typeof value === 'number') {
          return new Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: column.currency || 'EUR',
          }).format(value);
        }
        return value.toString();

      case 'number':
        if (typeof value === 'number') {
          return new Intl.NumberFormat('es-ES').format(value);
        }
        return value.toString();

      case 'boolean':
        return value ? 'Sí' : 'No';

      default:
        return value.toString();
    }
  }

  /**
   * Valida configuración de tabla
   */
  static validateTableConfig(columns: TableColumn[]): string[] {
    const errors: string[] = [];

    columns.forEach((col, index) => {
      if (!col.field) {
        errors.push(`Columna ${index + 1}: El campo 'field' es requerido`);
      }
      if (!col.header) {
        errors.push(`Columna ${index + 1}: El campo 'header' es requerido`);
      }
      if (col.filterable && col.filterType === 'dropdown' && !col.options?.length) {
        errors.push(`Columna ${col.header}: Las opciones son requeridas para filtros dropdown`);
      }
    });

    return errors;
  }

  /**
   * Inicializa valores de rango para filtros
   */
  static initializeRangeValues(columns: TableColumn[]): { [key: string]: number[] } {
    const ranges: { [key: string]: number[] } = {};
    columns.forEach((col) => {
      if (col.filterType === 'range') {
        ranges[col.field] = [0, 100];
      }
    });
    return ranges;
  }

  /**
   * Cuenta el número total de columnas incluyendo checkboxes y acciones
   */
  static getTotalColumns(
    columns: TableColumn[],
    hasSelection: boolean = false,
    hasMultiSelect: boolean = false,
    hasActions: boolean = false
  ): number {
    let total = columns.length;
    if (hasSelection && hasMultiSelect) total++;
    if (hasActions) total++;
    return total;
  }

  /**
   * Genera ID único para elementos de la tabla
   */
  static generateId(prefix: string = 'table'): string {
    return `${prefix}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Debounce function para búsquedas
   */
  static debounce<T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }

  /**
   * Obtiene configuración por defecto
   */
  static getDefaultConfig() {
    return {
      paginator: true,
      rows: 10,
      rowsPerPageOptions: [10, 25, 50],
      showCurrentPageReport: true,
      currentPageReportTemplate: 'Mostrando {first} a {last} de {totalRecords} registros',
      globalFilter: true,
      filterDelay: 300,
      responsiveLayout: 'stack',
      loading: false,
      skeleton: false,
      emptyMessage: 'No se encontraron registros.',
    };
  }
}