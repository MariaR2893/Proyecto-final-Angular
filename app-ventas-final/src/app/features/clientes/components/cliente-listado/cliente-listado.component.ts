import { Component, inject, OnInit, TemplateRef } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ClienteModel } from '../../model/cliente.model';
import { Router } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';
import Swal from 'sweetalert2';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';


@Component({
  selector: 'app-cliente-listado.component',
  imports: [ReactiveFormsModule, PaginationComponent],
  templateUrl: './cliente-listado.component.html',
  styleUrl: './cliente-listado.component.css',
})
export class ClienteListadoComponent implements OnInit{

  private readonly clienteService = inject(ClienteService);

  private readonly router = inject(Router);

  private readonly formBuilder = inject(FormBuilder);

  public clientes: ClienteModel[] = [];

  public clienteListadoForm!: FormGroup;

  public postsItems: Array<ClienteModel>=[];


  public modalRef?: BsModalRef;
  private modalService= inject(BsModalService)


  public post!: ClienteModel;


  ngOnInit(): void {
      this.list();
      this.createListadoForm()
  }

  buscar() {
    const apellidoPaterno = this.clienteListadoForm.controls['apellidoPaterno'].value
    this.clienteService.buscar(apellidoPaterno).subscribe({
      next: (res) => {
        //console.log(res);
        this.clientes = res;
        console.log(this.clientes);
        if(this.clientes){
          console.log('xx '+apellidoPaterno);
          this.clientes=this.clientes.filter(cli=> {
              return cli.apellido_paterno.includes(apellidoPaterno);
            });
           console.log(this.clientes);
        }
      },
      error(err) {
        console.error(err);
      },
    });


  }


  list() {
    this.clienteService.list().subscribe({
      next: (res) => {
        //console.log(res);
        this.clientes = res;
         this.postsItems=this.clientes.slice(0, 5);
      },
      error(err) {
        console.error(err);
      },
    });
  }

   edit(cliente: ClienteModel) {
    this.router.navigate(['home/clientes/registro', cliente.id])
  }

  delete(cliente: ClienteModel) {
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
        text: 'El cliente ' + cliente.apellido_paterno + ' será eliminado',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.clienteService.delete(cliente.id).subscribe({
            next: (res) => {
              //console.log(res);

              swalWithBootstrapButtons.fire({
                title: 'Eliminado!',
                text: 'El cliente ' + cliente.apellido_paterno + ' fue eliminado',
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
            text: 'El cliente ' + cliente.apellido_paterno + ' no fue eliminado',
            icon: 'error',
          });
        }
      });
  }
  nuevo(){
    this.router.navigate(['home/clientes/registro'])
  }

  createListadoForm() {
    this.clienteListadoForm = this.formBuilder.group({
      apellidoPaterno: ['']
    });
  }

   pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    const endItem = event.page * event.itemsPerPage;
    this.postsItems = this.clientes.slice(startItem, endItem);
  }


    openModal(template: TemplateRef<void>, post:ClienteModel) {
    this.post=post
    this.modalRef = this.modalService.show(template);
  }

}
