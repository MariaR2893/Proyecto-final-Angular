import { Component, inject, OnInit } from '@angular/core';
import { CategoriaService } from '../../services/categoria.service';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategoriaModel } from '../../model/categoria.model';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-categoria-registro.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categoria-registro.component.html',
  styleUrl: './categoria-registro.component.css',
})
export class CategoriaRegistroComponent implements OnInit{


  private readonly categoriaService = inject(CategoriaService);

  private readonly formBuilder = inject(FormBuilder);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly toastr = inject(ToastrService)

  public categoriaForm!: FormGroup;

  private id?: string;

  public submitted: boolean = false;

  ngOnInit(): void {
    this.createForm();
    this.getParameter(this.activatedRoute);
    //this.cargarCategorias()

  }

  save() {
    this.submitted = true;
    if (this.categoriaForm.invalid) {
      return;
    }



    const categoria: CategoriaModel = {
      descripcion: this.fc['descripcion'].value


    };

    if (this.id) {
      this.categoriaService.update(this.id, categoria).subscribe({
        next: (res) => {
          console.log(res);
           this.toastr.success('Aviso','El categoria fue actualizado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el categoria')
        },
      });
    } else {
      this.categoriaService.save(categoria).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Aviso','El categoria fue registrado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el categoria')
        },
      });
    }

  }
  cancelar() {
    this.router.navigate(['home/categorias/listado']);
  }

  getParameter(activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        if (params['id']) {
          console.log(params['id']);
          this.id = params['id'];

          this.categoriaService.findById(this.id).subscribe({
            next: (res) => {
              console.log(res);
              this.fc['descripcion'].setValue(res.descripcion);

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
    this.categoriaForm = this.formBuilder.group({
      descripcion: [
        '',
        [Validators.required, Validators.minLength(2), Validators.maxLength(50)],
      ]
    });
  }


  get fc(): { [key: string]: AbstractControl } {
    return this.categoriaForm.controls;
  }


}
