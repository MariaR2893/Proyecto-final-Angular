import { Component, inject, OnInit, TemplateRef } from '@angular/core';

import { Router } from '@angular/router';
import { VentaModel } from '../../model/venta.model';
import { VentaService } from '../../services/venta.service';
import Swal from 'sweetalert2';

import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-venta-listado.component',
  imports: [ReactiveFormsModule, PaginationComponent],
  templateUrl: './venta-listado.component.html',
  styleUrl: './venta-listado.component.css',
})
export class VentaListadoComponent implements OnInit{

 private readonly ventaService = inject(VentaService);

  private readonly router = inject(Router);

  private readonly formBuilder = inject(FormBuilder);

  public ventas: VentaModel[] = [];

  public ventaListadoForm!: FormGroup;

  public postsItems: Array<VentaModel>=[];


  public modalRef?: BsModalRef;
  private modalService= inject(BsModalService)


  public post!: VentaModel;





  ngOnInit(): void {
    this.list();
    this.createListadoForm()

  }




  list() {
    this.ventaService.list().subscribe({
      next: (res) => {
        //console.log(res);
        this.ventas = res;
        this.postsItems=this.ventas.slice(0, 5);
      },
      error(err) {
        console.error(err);
      },
    });
  }

   edit(venta: VentaModel) {
    this.router.navigate(['home/ventas/registro', venta.id])
  }

  delete(venta: VentaModel) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger',
      },
      buttonsStyling: false,
    });
    swalWithBootstrapButtons
      .fire({
        title: 'Confirmar eliminación',
        text: 'La venta con fecha ' + venta.fecha + ' será eliminado',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.ventaService.delete(venta.id).subscribe({
            next: (res) => {
              //console.log(res);

              swalWithBootstrapButtons.fire({
                title: 'Eliminado!',
                text: 'La venta con fecha ' + venta.fecha + ' fue eliminado',
                icon: 'success',
              });
            },
            error(err) {
              console.error(err);
            },
          });
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          swalWithBootstrapButtons.fire({
            title: 'Cancelado',
            text: 'La venta con fecha ' + venta.fecha + ' no fue eliminado',
            icon: 'error',
          });
        }
      });
  }
  nuevo(){
    this.router.navigate(['home/ventas/registro'])
  }

  createListadoForm() {
    this.ventaListadoForm = this.formBuilder.group({
      fecha: ['']
    });
  }

     pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    const endItem = event.page * event.itemsPerPage;
    this.postsItems = this.ventas.slice(startItem, endItem);
  }


  openModal(template: TemplateRef<void>, post:VentaModel) {
    this.post=post
    this.modalRef = this.modalService.show(template);
  }

}
