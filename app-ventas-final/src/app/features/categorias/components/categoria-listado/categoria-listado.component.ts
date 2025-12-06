import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoriaService } from '../../services/categoria.service';
import { CategoriaModel } from '../../model/categoria.model';
import Swal from 'sweetalert2';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PageChangedEvent, PaginationComponent } from 'ngx-bootstrap/pagination';

@Component({
  selector: 'app-categoria-listado.component',
  imports: [ReactiveFormsModule, PaginationComponent],
  templateUrl: './categoria-listado.component.html',
  styleUrl: './categoria-listado.component.css',
})
export class CategoriaListadoComponent implements OnInit {
  private readonly categoriaService = inject(CategoriaService);

  private readonly router = inject(Router);

  private readonly formBuilder = inject(FormBuilder);

  public categorias: CategoriaModel[] = [];

  public categoriaListadoForm!: FormGroup;


   public postsItems: Array<CategoriaModel>=[];


  ngOnInit(): void {
    this.list();
    this.createListadoForm();
  }


   buscar() {
    const descripcion = this.categoriaListadoForm.controls['descripcion'].value
    this.categoriaService.buscar(descripcion).subscribe({
      next: (res) => {
        //console.log(res);
        this.categorias = res;
        console.log(this.categorias);
        if(this.categorias){
          console.log('xx '+descripcion);
          this.categorias=this.categorias.filter(cat=> {
              return cat.descripcion.includes(descripcion);
            });
           console.log(this.categorias);
        }
      },
      error(err) {
        console.error(err);
      },
    });


  }



  list() {
    this.categoriaService.list().subscribe({
      next: (res) => {
        console.log(res);
        this.categorias = res;
        this.postsItems=this.categorias.slice(0, 5);
      },
      error(err) {
        console.error(err);
      },
    });
  }

  edit(categoria: CategoriaModel) {
    this.router.navigate(['home/categorias/registro', categoria.id]);
  }

  delete(categoria: CategoriaModel) {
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
        text: 'La categoria ' + categoria.descripcion + ' será eliminado',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.categoriaService.delete(categoria.id).subscribe({
            next: (res) => {
              console.log(res);

              swalWithBootstrapButtons.fire({
                title: 'Eliminado!',
                text:
                  'La categoria ' + categoria.descripcion + ' fue eliminado',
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
            text: 'La categoria ' + categoria.descripcion + ' no fue eliminado',
            icon: 'error',
          });
        }
      });
  }
  nuevo() {
    this.router.navigate(['home/categorias/registro']);
  }

    createListadoForm() {
    this.categoriaListadoForm = this.formBuilder.group({
      descripcion: ['']
    });
  }



   pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    const endItem = event.page * event.itemsPerPage;
    this.postsItems = this.categorias.slice(startItem, endItem);
  }



}
