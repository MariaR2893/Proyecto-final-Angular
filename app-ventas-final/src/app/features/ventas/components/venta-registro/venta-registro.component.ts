import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ClienteService } from "../../../clientes/services/cliente.service";
import { VentaService } from "../../services/venta.service";
import { ActivatedRoute, Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { ClienteModel } from "../../../clientes/model/cliente.model";
import { VentaModel } from "../../model/venta.model";
import { ProductoService } from "../../../productos/services/producto.service";
import { ProductoModel } from "../../../productos/model/producto.model";



@Component({
  selector: 'app-venta-registro.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './venta-registro.component.html',
  styleUrl: './venta-registro.component.css',
})
export class VentaRegistroComponent implements OnInit {



  private readonly ventaService = inject(VentaService);

  private readonly formBuilder = inject(FormBuilder);

  private readonly router = inject(Router);

  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly toastr = inject(ToastrService)


  private readonly productoService = inject(ProductoService);
  public productos: ProductoModel[] = [];


  private readonly clienteService = inject(ClienteService);
  public clientes: ClienteModel[] = [];

  public ventaForm!: FormGroup;

  private id?: string;

  public submitted: boolean = false;

  ngOnInit(): void {
    this.createForm();
    this.getParameter(this.activatedRoute);
    this.cargarCliente();
    this.cargarProducto();

  }

  save() {
    this.submitted = true;
    if (this.ventaForm.invalid) {
      return;
    }



    const venta: VentaModel = {
      fecha: this.fc['fecha'].value,
      clienteId: this.fc['clienteId'].value,
      productoId: this.fc['productoId'].value,
      cantidad: this.fc['cantidad'].value,
      precio_unitario: this.fc['precio_unitario'].value

    };

    if (this.id) {
      this.ventaService.update(this.id, venta).subscribe({
        next: (res) => {
          console.log(res);
           this.toastr.success('Aviso','La venta fue actualizado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar la venta')
        },
      });
    } else {
      this.ventaService.save(venta).subscribe({
        next: (res) => {
          console.log(res);
          this.toastr.success('Aviso','La venta fue registrado con éxito')
        },
        error:(err)=> {
          console.error(err);
          this.toastr.error('Error','Error al registrar el empleado')
        },
      });
    }

  }
  cancelar() {
    this.router.navigate(['home/ventas/listado']);
  }

  getParameter(activatedRoute: ActivatedRoute) {
    this.activatedRoute.params.subscribe({
      next: (params) => {
        if (params['id']) {
          console.log(params['id']);
          this.id = params['id'];

          this.ventaService.findById(this.id).subscribe({
            next: (res) => {
              console.log(res);
              this.fc['fecha'].setValue(res.fecha);
              this.fc['clienteId'].setValue(res.clienteId);
              this.fc['productoId'].setValue(res.productoId);
              this.fc['cantidad'].setValue(res.cantidad);
              this.fc['precio_unitario'].setValue(res.precio_unitario);
            },
            error(err) {
              console.error(err);
            },
          });
        }
      },
    });
  }

  cargarCliente() {
    this.clienteService.list().subscribe({
      next: (res) => {
        this.clientes = res;
      },
      error(err) {
        console.error(err);
      },
    });
  }


  cargarProducto() {
    this.productoService.list().subscribe({
      next: (res) => {
        this.productos = res;
      },
      error(err) {
        console.error(err);
      },
    });
  }


  createForm() {
    this.ventaForm = this.formBuilder.group({
      fecha: [
        '',
        [Validators.required, Validators.minLength(2), Validators.maxLength(20)],
      ],
      clienteId: [
        '',
        [
          Validators.required
        ],
      ],
      productoId: [
        '',
        [
          Validators.required
        ],
      ],
      cantidad: [
        '',
        [

          Validators.required,Validators.minLength(1),Validators.maxLength(20),

        ],
      ],
      precio_unitario: [
        '',
        [
          Validators.required,Validators.minLength(1),Validators.maxLength(20),
        ],
      ]
    });
  }

  get fc(): { [key: string]: AbstractControl } {
    return this.ventaForm.controls;
  }



}
