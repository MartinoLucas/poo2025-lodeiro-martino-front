import { TemplateRef } from '@angular/core';

// Tipos auxiliares
export type TableColumnType =
  | 'text'
  | 'number'
  | 'date'
  | 'currency'
  | 'egress'
  | 'boolean'
  | 'custom'
  | 'progress'
  | 'tag'
  | 'image'
  | 'multiselect'
  | 'dropdown';

export type FilterType =
  | 'text'
  | 'numeric'
  | 'date'
  | 'dropdown'
  | 'multiselect'
  | 'range'
  | 'currency'
  | 'boolean';

export type FilterMatchMode =
  | 'startsWith'
  | 'contains'
  | 'notContains'
  | 'endsWith'
  | 'equals'
  | 'notEquals'
  | 'in'
  | 'between'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte';

export type ButtonSeverity =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'danger'
  | 'help'
  | 'contrast'
  | 'warn';
export type TagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';
export type SeverityFunction = (value: any) => TagSeverity | null | undefined;

// Interfaces principales
export interface SelectOption {
  label: string;
  value: any;
  disabled?: boolean;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface TableColumn {
  field: string;
  header: string;
  type?: TableColumnType;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: FilterType;
  filterMatchMode?: FilterMatchMode;
  width?: string;
  minWidth?: string;
  options?: SelectOption[];
  optionLabel?: string;
  optionValue?: string;
  currency?: string;
  dateFormat?: string;
  customTemplate?: TemplateRef<any>;
  severity?: SeverityFunction;
  showValue?: boolean;
  colorField?: string;
  imageField?: string;
  imageStyle?: Record<string, any>;
  displayField?: string;
  required?: boolean;
  validator?: (value: any) => ValidationResult;
  /** Si devuelve false, la celda no se muestra (o placeholder). */
  visible?: (row: any) => boolean;
  /** Si devuelve true, la celda se pinta “gris” y no es interactiva. */
  disabled?: (row: any) => boolean;
}

export interface TableAction {
  icon: string;
  tooltip?: string;
  severity?: ButtonSeverity;
  outlined?: boolean;
  rounded?: boolean;
  callback: (rowData: any) => void;
  visible?: (rowData: any) => boolean;
  disabled?: (row: any) => boolean;
}

export interface TableHeaderAction {
  icon: string;
  label?: string;
  severity?: ButtonSeverity;
  outlined?: boolean;
  requireSelection?: boolean;
  callback: (selectedItems?: any[]) => void;
  visible?: boolean;
}

export interface TableConfig {
  selectable?: boolean;
  multiSelect?: boolean;
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  showCurrentPageReport?: boolean;
  currentPageReportTemplate?: string;
  globalFilter?: boolean;
  globalFilterFields?: string[];
  filterDelay?: number;
  loading?: boolean;
  skeleton?: boolean;
  emptyMessage?: string;
  errorMessage?: string;
  responsiveLayout?: 'stack' | 'scroll';
  exportable?: boolean;
  headerActions?: boolean;
  retryCallback?: () => void;
  /** Decide si la fila se puede seleccionar. */
  rowSelectable?: (row: any) => boolean;
  /** Si true, oculta el checkbox cuando rowSelectable()==false. */
  hideUnselectableCheckbox?: boolean;
}

export interface TableState {
  searchValue: string;
  rangeValues: { [key: string]: number[] };
  selectedItems: any[];
}

export interface ExportOptions {
  format: 'excel' | 'csv' | 'pdf';
  filename?: string;
  includeHeaders?: boolean;
  selectedOnly?: boolean;
}