import { computed, Signal, signal } from '@angular/core';
import { TableLazyLoadEvent } from 'primeng/table';
import { TableColumn, TableConfig, TableAction, TableHeaderAction } from '../table.interfaces';

export abstract class AbstractTableConfig<T> {
  protected totalRecords = signal<number>(0);
  protected dataItems = signal<T[]>([]);
  protected selectedItems = signal<T[]>([]);
  protected loading = signal<boolean>(true);
  protected lasLazyLoadEvent?: TableLazyLoadEvent;
  protected visibleColumns = signal<string[]>([]);

  protected abstract itemsColumns: TableColumn[];
  protected abstract itemsConfig: Signal<TableConfig>;
  protected abstract itemsActions: TableAction[];
  protected abstract itemsHeaderActions: TableHeaderAction[];

  protected abstract viewItem(item: T): void;
  protected abstract editItem(item: T): void;
  protected abstract deleteItem(item: T): void;
  protected abstract addItem(item: T): void;
  protected abstract deleteMultipleItems(item: T[]): void;
  protected abstract onLazyLoad(event?: TableLazyLoadEvent): void;

  setVisibleColumns(cols: string[]) {
    this.visibleColumns.set(cols);
  }
}
