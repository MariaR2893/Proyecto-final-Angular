import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../../categorias/services/categoria.service';
import { CategoriaModel } from '../../../categorias/model/categoria.model';
import { ToastrService } from 'ngx-toastr';
import { ProductoModel } from '../../model/producto.model';


@Component({
  selector: 'app-producto-registro.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './producto-registro.component.html',
  styleUrl: './producto-registro.component.css',
})
export class ProductoRegistroComponent implements OnInit{

  private readonly productoService = inject(ProductoService);

  private readonly categoriaService = inject(CategoriaService);

  private readonly formBuilder = inject(FormBuilder);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly toastr = inject(ToastrService)

  public categorias: CategoriaModel[] = [];

  public productoForm!: FormGroup;

  private id?: string;

  public submitted: boolean = false;

  ngOnInit(): void {
    this.createForm();
    this.getParameter(this.activatedRoute);
    this.cargarCategorias()

  }

  save() {
    this.submitted = true;
    if (this.productoForm.invalid) {
      return;
    }



    const producto: ProductoModel = {
      nombre: this.fc['nombre'].value,
      descripcion: this.fc['descripcion'].value,
      unidad: this.fc['unidad'].value,
      precio: this.fc['precio'].value,
      categoriaId: this.fc['categoriaId'].value
    };

    if (this.id) {
      this.productoService.update(this.id, producto).subscribe({
        next: (res) => {
          console.log(res);
           this.toastr.success('Aviso','El producto fue actualizado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el producto')
        },
      });
    } else {
      this.productoService.save(producto).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Aviso','El producto fue registrado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el producto')
        },
      });
    }

  }
  cancelar() {
    this.router.navigate(['home/productos/listado']);
  }

  getParameter(activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        if (params['id']) {
          console.log(params['id']);
          this.id = params['id'];

          this.productoService.findById(this.id).subscribe({
            next: (res) => {
              console.log(res);
              this.fc['nombre'].setValue(res.nombre);
              this.fc['descripcion'].setValue(res.descripcion);
              this.fc['unidad'].setValue(res.unidad);
              this.fc['precio'].setValue(res.precio);
              this.fc['categoriaId'].setValue(res.categoriaId);
            },
            error(err) {
              console.error(err);
            },
          });
        }
      },
    });
  }

  cargarCategorias() {
    this.categoriaService.list().subscribe({
      next: (res) => {
        this.categorias = res;
      },
      error(err) {
        console.error(err);
      },
    });
  }

  createForm() {
    this.productoForm = this.formBuilder.group({
      nombre: [
        '',
        [Validators.required, Validators.minLength(4), Validators.maxLength(50)],
      ],
      descripcion: [
        '',
        [
          Validators.required,Validators.minLength(4),Validators.maxLength(50),
        ],
      ],
      unidad: [
        '',
        [
          Validators.required,Validators.minLength(1),Validators.maxLength(50),
        ],
      ],
      precio: [
        '',
        [
          Validators.required,Validators.minLength(1),Validators.maxLength(50),
        ],
      ],
      categoriaId: [
        '',
        [
          Validators.required
        ],
      ]
    });
  }

  get fc(): { [key: string]: AbstractControl } {
    return this.productoForm.controls;
  }


}
