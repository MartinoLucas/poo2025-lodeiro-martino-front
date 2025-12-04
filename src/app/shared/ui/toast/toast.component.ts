import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  standalone: true,
  selector: 'app-toast',
  imports: [],
  providers: [MessageService, ConfirmationService],
  template: '',
})
// export interface ToastMessageOptions {
//   text?: any;
//   severity?: string;
//   summary?: string;
//   detail?: string;
//   id?: any;
//   key?: string;
//   life?: number;
//   sticky?: boolean;
//   closable?: boolean;
//   data?: any;
//   icon?: string;
//   contentStyleClass?: string;
//   styleClass?: string;
//   closeIcon?: string;
// }
export class ToastComponent {
  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}
  confirm0(
    event: Event,
    Tittle: string,
    message: string,
    icon: string,
    withoutButtoms: boolean,
    onAccept: () => void,
    onReject?: () => void
  ) {
    const cfg: any = {
      target: event?.target as EventTarget, // si usás ConfirmPopup
      message,
      header: Tittle,
      icon: icon,

      // Botón Cancelar siempre visible
      rejectLabel: 'Cancelar',
      rejectButtonProps: { label: 'Cancelar', severity: 'secondary', outlined: true },
      reject: onReject ?? (() => {}),

      // 👉 claves para ocultar/mostrar botones
      acceptVisible: !withoutButtoms, // oculta Aceptar cuando viene true
      rejectVisible: true,

      // (opcional) foco por accesibilidad cuando no hay Aceptar
      defaultFocus: withoutButtoms ? 'close' : 'accept',
    };

    if (!withoutButtoms) {
      cfg.acceptButtonProps = { label: 'Enviar', severity: 'success' };
      cfg.accept = onAccept;
    }

    this.confirmationService.confirm(cfg);
  }

  confirm1(event: Event, message: string, onAccept: () => void, onReject?: () => void) {
    this.confirmationService.confirm({
      target: event?.target as EventTarget,
      message,
      header: 'Dar de alta',
      icon: 'pi pi-history',
      rejectLabel: 'Cancelar',
      rejectButtonProps: {
        label: 'Cancelar',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Aceptar',
        severity: 'success',
      },
      accept: onAccept,
      reject:
        onReject ??
        (() => {
          this.messageService.add({
            severity: 'info',
            summary: 'Cancelado',
            detail: 'Acción cancelada',
          });
        }),
    });
  }

  confirm2(event: Event, message: string, onAccept: () => void, onReject?: () => void) {
    this.confirmationService.confirm({
      target: event?.target as EventTarget,
      message,
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      rejectLabel: 'Cancelar',
      rejectButtonProps: {
        label: 'Cancelar',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Eliminar',
        severity: 'danger',
      },
      accept: onAccept,
      reject:
        onReject ??
        (() => {
          this.messageService.add({
            severity: 'info',
            summary: 'Cancelado',
            detail: 'Eliminación cancelada',
          });
        }),
    });
  }
  confirm3(event: Event, message: string, onAccept: () => void, onReject?: () => void) {
    this.confirmationService.confirm({
      target: event?.target as EventTarget,
      message,
      header: 'Confirmación',
      icon: 'pi pi-user-minus',
      rejectLabel: 'Cancelar',
      rejectButtonProps: {
        label: 'Cancelar',
        severity: 'secondary',
        outlined: true,
      },
      acceptButtonProps: {
        label: 'Dar de baja',
        severity: 'danger',
      },
      accept: onAccept,
      reject:
        onReject ??
        (() => {
          this.messageService.add({
            severity: 'info',
            summary: 'Cancelado',
            detail: 'Eliminación cancelada',
          });
        }),
    });
  }

  showSuccess(
    title: string,
    message: string,
    life?: number,
    sticky?: boolean,
    closable?: boolean,
    data?: any,
    icon?: string,
    contentStyleClass?: string,
    styleClass?: string,
    closeIcon?: string
  ) {
    this.messageService.add({
      severity: 'success',
      summary: title,
      detail: message,
      // id: 'success',
      // key: 'success',
      life: life ?? 3000,
      sticky: sticky ?? false,
      closable: closable ?? false,
      data: data ?? undefined,
      icon: icon ?? undefined,
      contentStyleClass: contentStyleClass ?? undefined,
      styleClass: styleClass ?? undefined,
      closeIcon: closeIcon ?? undefined,
    });
  }
  showInfo(
    title: string,
    message: string,
    life?: number,
    sticky?: boolean,
    closable?: boolean,
    data?: any,
    icon?: string,
    contentStyleClass?: string,
    styleClass?: string,
    closeIcon?: string
  ) {
    this.messageService.add({
      severity: 'info',
      summary: title,
      detail: message,
      // id: 'success',
      // key: 'success',
      life: life ?? 3000,
      sticky: sticky ?? false,
      closable: closable ?? false,
      data: data ?? undefined,
      icon: icon ?? undefined,
      contentStyleClass: contentStyleClass ?? undefined,
      styleClass: styleClass ?? undefined,
      closeIcon: closeIcon ?? undefined,
    });
  }
  showWarn(
    title: string,
    message: string,
    life?: number,
    sticky?: boolean,
    closable?: boolean,
    data?: any,
    icon?: string,
    contentStyleClass?: string,
    styleClass?: string,
    closeIcon?: string
  ) {
    this.messageService.add({
      severity: 'warn',
      summary: title,
      detail: message,
      // id: 'success',
      // key: 'success',
      life: life ?? 3000,
      sticky: sticky ?? false,
      closable: closable ?? false,
      data: data ?? undefined,
      icon: icon ?? undefined,
      contentStyleClass: contentStyleClass ?? undefined,
      styleClass: styleClass ?? undefined,
      closeIcon: closeIcon ?? undefined,
    });
  }
  showError(
    title: string,
    message: string,
    life?: number,
    sticky?: boolean,
    closable?: boolean,
    data?: any,
    icon?: string,
    contentStyleClass?: string,
    styleClass?: string,
    closeIcon?: string
  ) {
    this.messageService.add({
      severity: 'error',
      summary: title,
      detail: message,
      // id: 'success',
      // key: 'success',
      life: life ?? 3000,
      sticky: sticky ?? false,
      closable: closable ?? false,
      data: data ?? undefined,
      icon: icon ?? undefined,
      contentStyleClass: contentStyleClass ?? undefined,
      styleClass: styleClass ?? undefined,
      closeIcon: closeIcon ?? undefined,
    });
  }
  showSecondary(
    title: string,
    message: string,
    life?: number,
    sticky?: boolean,
    closable?: boolean,
    data?: any,
    icon?: string,
    contentStyleClass?: string,
    styleClass?: string,
    closeIcon?: string
  ) {
    this.messageService.add({
      severity: 'secondary',
      summary: title,
      detail: message,
      // id: 'success',
      // key: 'success',
      life: life ?? 3000,
      sticky: sticky ?? false,
      closable: closable ?? false,
      data: data ?? undefined,
      icon: icon ?? undefined,
      contentStyleClass: contentStyleClass ?? undefined,
      styleClass: styleClass ?? undefined,
      closeIcon: closeIcon ?? undefined,
    });
  }
  showContrast(
    title: string,
    message: string,
    life?: number,
    sticky?: boolean,
    closable?: boolean,
    data?: any,
    icon?: string,
    contentStyleClass?: string,
    styleClass?: string,
    closeIcon?: string
  ) {
    this.messageService.add({
      severity: 'contrast',
      summary: title,
      detail: message,
      // id: 'success',
      // key: 'success',
      life: life ?? 3000,
      sticky: sticky ?? false,
      closable: closable ?? false,
      data: data ?? undefined,
      icon: icon ?? undefined,
      contentStyleClass: contentStyleClass ?? undefined,
      styleClass: styleClass ?? undefined,
      closeIcon: closeIcon ?? undefined,
    });
  }
}
