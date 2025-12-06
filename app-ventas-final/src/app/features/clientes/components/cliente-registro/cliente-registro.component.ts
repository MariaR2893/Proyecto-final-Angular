import { Component, inject, OnInit } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ClienteModel } from '../../model/cliente.model';
import { CommonModule } from '@angular/common';
import { customEmailValidator } from '../../../../shared/validators/CustomEmailValidator';

@Component({
  selector: 'app-cliente-registro.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cliente-registro.component.html',
  styleUrl: './cliente-registro.component.css',
})
export class ClienteRegistroComponent implements OnInit{


  private readonly clienteService = inject(ClienteService);

  private readonly formBuilder = inject(FormBuilder);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly toastr = inject(ToastrService)

  public clienteForm!: FormGroup;

  private id?: string;

  public submitted: boolean = false;

  ngOnInit(): void {
    this.createForm();
    this.getParameter(this.activatedRoute);
    //this.cargarCategorias()

  }

  save() {
    this.submitted = true;
    if (this.clienteForm.invalid) {
      return;
    }



    const cliente: ClienteModel = {
      dni: this.fc['dni'].value,
      apellido_paterno: this.fc['apellidoPaterno'].value,
      apellido_materno: this.fc['apellidoMaterno'].value,
      nombres: this.fc['nombres'].value,
      correo: this.fc['correo'].value,
      telefono: this.fc['telefono'].value

    };

    if (this.id) {
      this.clienteService.update(this.id, cliente).subscribe({
        next: (res) => {
          console.log(res);
           this.toastr.success('Aviso','El cliente fue actualizado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el cliente')
        },
      });
    } else {
      this.clienteService.save(cliente).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Aviso','El cliente fue registrado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el cliente')
        },
      });
    }

  }
  cancelar() {
    this.router.navigate(['home/clientes/listado']);
  }

  getParameter(activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        if (params['id']) {
          console.log(params['id']);
          this.id = params['id'];

          this.clienteService.findById(this.id).subscribe({
            next: (res) => {
              console.log(res);
              this.fc['dni'].setValue(res.dni);
              this.fc['apellidoPaterno'].setValue(res.apellido_paterno);
              this.fc['apellidoMaterno'].setValue(res.apellido_materno);
              this.fc['nombres'].setValue(res.nombres);
              this.fc['correo'].setValue(res.correo);
              this.fc['telefono'].setValue(res.telefono);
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
    this.clienteForm = this.formBuilder.group({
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
      ]
    });
  }


  get fc(): { [key: string]: AbstractControl } {
    return this.clienteForm.controls;
  }


}
