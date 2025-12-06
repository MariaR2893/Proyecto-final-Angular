import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UsuarioModel } from '../../model/usuario.model';
import Swal from 'sweetalert2';
import { UsuarioService } from '../../services/usuario.service';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-usuario-listado.component',
  imports: [ReactiveFormsModule],
  templateUrl: './usuario-listado.component.html',
  styleUrl: './usuario-listado.component.css',
})
export class UsuarioListadoComponent implements OnInit{


  private readonly usuarioService = inject(UsuarioService);

  private readonly router = inject(Router);

  private readonly formBuilder = inject(FormBuilder);

  public usuarios: UsuarioModel[] = [];

  public usuarioListadoForm!: FormGroup;


  public modalRef?: BsModalRef;
  private modalService= inject(BsModalService)


  public post!:   UsuarioModel;


  ngOnInit(): void {
      this.list();
      this.createListadoForm()
  }

  buscar() {
    const apellidoPaterno = this.usuarioListadoForm.controls['apellidoPaterno'].value
    this.usuarioService.buscar(apellidoPaterno).subscribe({
      next: (res) => {
        //console.log(res);
        this.usuarios = res;
        console.log(this.usuarios);
        if(this.usuarios){
          console.log('xx '+apellidoPaterno);
          this.usuarios=this.usuarios.filter(cli=> {
              return cli.apellido_paterno.includes(apellidoPaterno);
            });
           console.log(this.usuarios);
        }
      },
      error(err) {
        console.error(err);
      },
    });


  }


  list() {
    this.usuarioService.list().subscribe({
      next: (res) => {
        //console.log(res);
        this.usuarios = res;
      },
      error(err) {
        console.error(err);
      },
    });
  }

   edit(usuario: UsuarioModel) {
    this.router.navigate(['home/usuarios/registro', usuario.id])
  }

  delete(usuario: UsuarioModel) {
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
        text: 'El usuario ' + usuario.apellido_paterno + ' será eliminado',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.usuarioService.delete(usuario.id).subscribe({
            next: (res) => {
              //console.log(res);

              swalWithBootstrapButtons.fire({
                title: 'Eliminado!',
                text: 'El usuario ' + usuario.apellido_paterno + ' fue eliminado',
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
            text: 'El usuario ' + usuario.apellido_paterno + ' no fue eliminado',
            icon: 'error',
          });
        }
      });
  }
  nuevo(){
    this.router.navigate(['home/usuarios/registro'])
  }

  createListadoForm() {
    this.usuarioListadoForm = this.formBuilder.group({
      apellidoPaterno: ['']
    });
  }


   openModal(template: TemplateRef<void>, post:UsuarioModel) {
    this.post=post
    this.modalRef = this.modalService.show(template);
  }

}
