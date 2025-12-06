import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuario.service';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UsuarioModel } from '../../model/usuario.model';
import { CommonModule } from '@angular/common';
import { customEmailValidator } from '../../../../shared/validators/CustomEmailValidator';

@Component({
  selector: 'app-usuario-registro.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario-registro.component.html',
  styleUrl: './usuario-registro.component.css',
})
export class UsuarioRegistroComponent implements OnInit {


  private readonly usuarioService = inject(UsuarioService);

  private readonly formBuilder = inject(FormBuilder);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly toastr = inject(ToastrService)

  public usuarioForm!: FormGroup;

  private id?: string;

  public submitted: boolean = false;

  ngOnInit(): void {
    this.createForm();
    this.getParameter(this.activatedRoute);
    //this.cargarCategorias()

  }

  save() {
    this.submitted = true;
    if (this.usuarioForm.invalid) {
      return;
    }



    const usuario: UsuarioModel = {
      dni: this.fc['dni'].value,
      apellido_paterno: this.fc['apellidoPaterno'].value,
      apellido_materno: this.fc['apellidoMaterno'].value,
      nombres: this.fc['nombres'].value,
      direccion: this.fc['direccion'].value,
      correo: this.fc['correo'].value,
      telefono: this.fc['telefono'].value,
      usuario: this.fc['usuario'].value,
      contraseña: this.fc['contraseña'].value,
    };

    if (this.id) {
      this.usuarioService.update(this.id, usuario).subscribe({
        next: (res) => {
          console.log(res);
           this.toastr.success('Aviso','El usuario fue actualizado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el usuario')
        },
      });
    } else {
      this.usuarioService.save(usuario).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Aviso','El usuario fue registrado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el usuario')
        },
      });
    }

  }
  cancelar() {
    this.router.navigate(['home/usuarios/listado']);
  }

  getParameter(activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        if (params['id']) {
          console.log(params['id']);
          this.id = params['id'];

          this.usuarioService.findById(this.id).subscribe({
            next: (res) => {
              console.log(res);
              this.fc['dni'].setValue(res.dni);
              this.fc['apellidoPaterno'].setValue(res.apellido_paterno);
              this.fc['apellidoMaterno'].setValue(res.apellido_materno);
              this.fc['nombres'].setValue(res.nombres);
              this.fc['direccion'].setValue(res.direccion);
              this.fc['correo'].setValue(res.correo);
              this.fc['telefono'].setValue(res.telefono);
              this.fc['usuario'].setValue(res.usuario);
              this.fc['contraseña'].setValue(res.contraseña);
            },
            error(err) {
              console.error(err);
            },
          });
        }
      },
    });
  }


createForm() {
    this.usuarioForm = this.formBuilder.group({
      dni: [
        '',
        [Validators.required, Validators.minLength(2), Validators.maxLength(10)],
      ],
      apellidoPaterno: [
        '',
        [
          Validators.required,Validators.minLength(2),Validators.maxLength(50),
        ],
      ],
      apellidoMaterno: [
        '',
        [
          Validators.required,Validators.minLength(2),Validators.maxLength(50),
        ],
      ],
      nombres: [
        '',
        [
          Validators.required,Validators.minLength(2),Validators.maxLength(50),
        ],
      ],
      direccion: [
        '',
        [
          Validators.required,Validators.minLength(2),Validators.maxLength(50),
        ],
      ],
      correo: [
        '',
        [
          //Validators.required,Validators.email,
          Validators.required, customEmailValidator()

        ],
      ],
      telefono: [
        '',
        [
          Validators.required,Validators.minLength(5),Validators.maxLength(50),
        ],
      ],
      usuario: [
        '',
        [
          Validators.required,Validators.minLength(2),Validators.maxLength(50),
        ],
      ],
      contraseña: [
        '',
        [
          Validators.required,Validators.minLength(5),Validators.maxLength(50),
        ],
      ]
    });
  }


  get fc(): { [key: string]: AbstractControl } {
    return this.usuarioForm.controls;
  }



}
