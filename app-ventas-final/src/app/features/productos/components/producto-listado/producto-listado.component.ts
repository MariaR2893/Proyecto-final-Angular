import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { ProductoModel } from '../../model/producto.model';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto-listado.component',
  imports: [ReactiveFormsModule, PaginationComponent],
  templateUrl: './producto-listado.component.html',
  styleUrl: './producto-listado.component.css',
})
export class ProductoListadoComponent implements OnInit {

private readonly productoService = inject(ProductoService);

  private readonly router = inject(Router);

  private readonly formBuilder = inject(FormBuilder);

  public productos: ProductoModel[] = [];

  public productoListadoForm!: FormGroup;

  public postsItems: Array<ProductoModel>=[];


  public modalRef?: BsModalRef;
  private modalService= inject(BsModalService)


  public post!: ProductoModel;



  ngOnInit(): void {
    this.list();
    this.createListadoForm()

  }

  buscar() {
    const nombre = this.productoListadoForm.controls['nombre'].value
    this.productoService.buscar(nombre).subscribe({
      next: (res) => {
        console.log(res);
        this.productos = res;
        console.log(this.productos);
        if(this.productos){
          console.log('xx '+nombre);
          this.productos=this.productos.filter(pr=> {
              return pr.nombre.includes(nombre);
            });
           console.log(this.productos);
        }
      },
      error(err) {
        console.error(err);
      },
    });


  }


  list() {
    this.productoService.list().subscribe({
      next: (res) => {
        //console.log(res);
        this.productos = res;
        this.postsItems=this.productos.slice(0, 10);
      },
      error(err) {
        console.error(err);
      },
    });
  }

   edit(producto: ProductoModel) {
    this.router.navigate(['home/productos/registro', producto.id])
  }

  delete(producto: ProductoModel) {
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
        text: 'El producto ' + producto.nombre + ' será eliminado',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.productoService.delete(producto.id).subscribe({
            next: (res) => {
              //console.log(res);

              swalWithBootstrapButtons.fire({
                title: 'Eliminado!',
                text: 'El producto ' + producto.nombre + ' fue eliminado',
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
            text: 'El producto' + producto.nombre + ' no fue eliminado',
            icon: 'error',
          });
        }
      });
  }
  nuevo(){
    this.router.navigate(['home/productos/registro'])
  }

  createListadoForm() {
    this.productoListadoForm = this.formBuilder.group({
      nombre: ['']
    });
  }

    pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    const endItem = event.page * event.itemsPerPage;
    this.postsItems = this.productos.slice(startItem, endItem);
  }


  openModal(template: TemplateRef<void>, post:ProductoModel) {
    this.post=post
    this.modalRef = this.modalService.show(template);
  }

}
