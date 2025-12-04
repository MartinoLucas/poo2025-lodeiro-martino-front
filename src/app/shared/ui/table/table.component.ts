import {
  Component,
  input,
  output,
  signal,
  computed,
  effect,
  OnDestroy,
  ViewChild,
  OnInit,
  Injector,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';
import { ToastComponent } from '../toast/toast.component';

// PrimeNG Imports
import { TableModule, Table, TableLazyLoadEvent } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { SliderModule } from 'primeng/slider';
import { ProgressBarModule } from 'primeng/progressbar';
import { DatePickerModule } from 'primeng/datepicker';
import { TooltipModule } from 'primeng/tooltip';
import { SkeletonModule } from 'primeng/skeleton';
import { PopoverModule } from 'primeng/popover';

// Interfaces y utilidades
import {
  TableColumn,
  TableConfig,
  TableAction,
  TableHeaderAction,
  ButtonSeverity,
  ValidationResult,
  ExportOptions,
  TagSeverity,
} from './table.interfaces';
import { TableUtils } from './table.utils';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    TagModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    MultiSelectModule,
    InputTextModule,
    SelectModule,
    SliderModule,
    ProgressBarModule,
    DatePickerModule,
    TooltipModule,
    SkeletonModule,
    PopoverModule,
  ],
  providers: [ToastComponent],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
})
export class TableComponent implements OnInit, OnDestroy {
  private _toastSvc = inject(ToastComponent);
  // Input signals
  data = input<any[]>([]);
  columns = input<TableColumn[]>([]);
  config = input<TableConfig>({});
  actions = input<TableAction[]>([]);
  headerActions = input<TableHeaderAction[]>([]);
  dataKey = input<string>('id');
  selectedItems = input<any[]>([]);

  // Output signals
  selectionChange = output<any[]>();
  selectedItemsChange = output<any[]>();
  rowSelect = output<any>();
  rowUnselect = output<any>();

  // State signals
  searchValue = signal<string>('');
  rangeValues = signal<{ [key: string]: number[] }>({});
  internalSelectedItems = signal<any[]>([]);

  totalRecords = input<number>(0);
  loading = signal<boolean>(false);
  lazyLoad = output<TableLazyLoadEvent>();

  // ➜ INPUT: columnas visibles iniciales
  visibleColumns = input<string[]>([]);

  // ➜ OUTPUT: notifica al padre cada cambio
  visibleColumnsChange = output<string[]>();

  internalVisibleColumns = signal<string[]>([]);

  // ViewChild para acceder a la tabla
  @ViewChild('dt') table!: Table;

  // Computed properties
  totalColumns = computed(() =>
    TableUtils.getTotalColumns(
      this.columns(),
      this.config().selectable,
      this.config().multiSelect,
      this.actions().length > 0
    )
  );

  effectiveConfig = computed(() => {
    const merged = {
      ...TableUtils.getDefaultConfig(),
      ...this.config(),
    };

    if (!merged.responsiveLayout) {
      merged.responsiveLayout = 'stack';
    }

    return merged;
  });

  // Subjects para cleanup y debounce
  private destroy$ = new Subject<void>();
  private filterSubject = new Subject<string>();
  myService: any;

  constructor(private injector: Injector = inject(Injector)) {
    effect(
      () => {
        this.internalVisibleColumns.set(
          this.visibleColumns()?.length ? this.visibleColumns() : this.columns().map((c) => c.field)
        );
      },
      { injector: this.injector } // cleanup automático
    );

    /* 2️⃣ Emite al padre cada vez que cambia la visibilidad */
    effect(() => this.visibleColumnsChange.emit(this.internalVisibleColumns()), {
      injector: this.injector,
    });

    // Effect para inicializar range values cuando cambien las columnas
    effect(() => {
      const ranges = TableUtils.initializeRangeValues(this.columns());
      this.rangeValues.set(ranges);
    });

    // Effect para sincronizar selección externa con interna
    effect(() => {
      const externalSelection = this.selectedItems();
      this.internalSelectedItems.set(externalSelection);
    });

    // Effect para emitir cambios de selección
    effect(() => {
      const selected = this.internalSelectedItems();
      this.selectionChange.emit(selected);
      this.selectedItemsChange.emit(selected);
    });
  }

  // handler del multiselect
  onVisibleColumnsChange(fields: string[]) {
    this.internalVisibleColumns.set(fields);
  }

  // computed para pintar solo las visibles
  filteredColumns = computed(() =>
    this.columns().filter((col) => this.internalVisibleColumns().includes(col.field))
  );

  ngOnInit() {
    // Setup debounced search
    this.filterSubject
      .pipe(debounceTime(this.effectiveConfig().filterDelay || 300), takeUntil(this.destroy$))
      .subscribe((value) => {
        // 1) Filtras en la UI
        // if (this.table) {
        //   this.table.filterGlobal(value, 'contains');
        // }
        // 2) Tras debounce, avisas al padre que cargue datos
        this.lazyLoad.emit({
          first: this.table.first ?? 0,
          rows: this.table.rows,
          sortField: this.table.sortField,
          sortOrder: this.table.sortOrder,
          globalFilter: value,
          filters: this.table.filters,
        });
      });

    // Validar configuración
    const errors = TableUtils.validateTableConfig(this.columns());
    if (errors.length > 0) {
      console.warn('Errores en configuración de tabla:', errors);
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.filterSubject.complete();
  }

  // Métodos públicos de la tabla
  clear(table: Table) {
    table.clear();
    this.searchValue.set('');
  }

  refresh() {
    if (this.table) {
      this.table.reset();
    }
  }

  // Métodos de filtrado
  onGlobalFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchValue.set(value);
    // dispara un nuevo lazyLoad con el globalFilter actualizado
    this.filterSubject.next(value);
  }

  // Métodos de selección
  onSelectionChange(event: any) {
    const next = (Array.isArray(event) ? event : [event])
      // ⬅️  usa tu helper central
      .filter((row) => this.isRowSelectable(row));
    this.internalSelectedItems.set(next);
  }

  onRowSelect(event: any) {
    this.rowSelect.emit(event.data);
  }

  onRowUnselect(event: any) {
    this.rowUnselect.emit(event.data);
  }

  // Métodos de rango
  updateRangeValue(field: string, value: number[]) {
    const current = this.rangeValues();
    this.rangeValues.set({
      ...current,
      [field]: value,
    });
  }

  // Métodos de utilidad
  getFieldValue(object: any, path: string): any {
    return TableUtils.getFieldValue(object, path);
  }

  getSeverity(value: any, column: TableColumn): TagSeverity | null | undefined {
    const resolved = column.severity ? column.severity(value) : undefined;
    return resolved ?? 'info';
  }

  isActionVisible(action: TableAction, rowData: any): boolean {
    return !action.visible || action.visible(rowData);
  }

  isHeaderActionVisible(action: TableHeaderAction): boolean {
    if (action.visible === undefined) {
      return true;
    }
    return action.visible;
  }

  isHeaderActionDisabled(action: TableHeaderAction): boolean {
    return !!(
      action.requireSelection &&
      (!this.internalSelectedItems() || this.internalSelectedItems().length === 0)
    );
  }

  // Métodos de validación
  validateField(value: any, column: TableColumn): ValidationResult {
    return TableUtils.validateField(value, column);
  }

  // Métodos de exportación
  exportData(options: ExportOptions = { format: 'csv' }) {
    const exportData = TableUtils.prepareExportData(
      this.data(),
      this.columns(),
      this.internalSelectedItems(),
      options.selectedOnly || false
    );

    switch (options.format) {
      case 'csv':
        this.exportToCSV(exportData, options.filename);
        break;
      case 'excel':
        this.exportToExcel(exportData, options.filename);
        break;
      case 'pdf':
        this.exportToPDF(exportData, options.filename);
        break;
    }
  }

  private exportToCSV(data: any[], filename?: string) {
    const csv = TableUtils.convertToCSV(data, this.columns());
    const finalFilename = filename || TableUtils.generateFilename('table-export', 'csv');
    TableUtils.downloadCSV(csv, finalFilename);
  }

  private exportToExcel(data: any[], filename?: string) {
    // Implementar con SheetJS si está disponible
    this._toastSvc.showInfo('Exportar a Excel', 'Funcionalidad en desarrollo');
    // TODO: Implementar exportación a Excel
  }

  private exportToPDF(data: any[], filename?: string) {
    // Implementar con jsPDF si está disponible
    this._toastSvc.showInfo('Exportar a PDF', 'Funcionalidad en desarrollo');
    // TODO: Implementar exportación a PDF
  }

  // Métodos para templates personalizados
  getTemplateContext(rowData: any, rowIndex: number, field: string) {
    return {
      $implicit: rowData,
      rowData,
      rowIndex,
      field,
      value: this.getFieldValue(rowData, field),
    };
  }

  // Métodos de estado
  hasData(): boolean {
    return this.data().length > 0;
  }

  hasSelection(): boolean {
    return this.internalSelectedItems().length > 0;
  }

  getSelectedCount(): number {
    return this.internalSelectedItems().length;
  }

  getTotalRecords(): number {
    return this.data().length;
  }

  // helpers
  isCellVisible = (col: TableColumn, row: any) => !col.visible || col.visible(row);

  isCellDisabled = (col: TableColumn, row: any) => !!col.disabled && col.disabled(row);

  isActionDisabled = (act: TableAction, row: any) => !!act.disabled && act.disabled(row);

  isRowSelectable = (row: any) => {
    const fn = this.effectiveConfig().rowSelectable;
    return fn ? fn(row) : true;
  };

  isAnyRowSelectable = () => this.data().some(this.isRowSelectable);

  // Métodos para debugging
  /*logTableState() {
      data: this.data(),
      columns: this.columns(),
      config: this.effectiveConfig(),
      selectedItems: this.internalSelectedItems(),
      searchValue: this.searchValue(),
      rangeValues: this.rangeValues(),
    });
  }*/
}