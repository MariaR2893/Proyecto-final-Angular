import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ProductoModel } from "../model/producto.model";
import { Observable } from "rxjs";
import { environment } from "../../../../environments/environment.development";

@Injectable({
  providedIn:'root',
})
export class ProductoService{

  //url='http://localhost:3000/productos';
  url=`${environment.API_BASE}/productos`

  private readonly httpClient= inject(HttpClient)

  list():Observable<ProductoModel[]>{
    return this.httpClient.get<ProductoModel[]>(this.url);
  }

   buscar(nombre:string):Observable<ProductoModel[]>{
    const url_local =`${this.url}?nombre_like=${nombre}`
    console.log(url_local)
    return this.httpClient.get<ProductoModel[]>(url_local);
  }

  findById(id?:string):Observable<ProductoModel>{
    return this.httpClient.get<ProductoModel>(`${this.url}/${id}`);
  }

  save(producto:ProductoModel):Observable<ProductoModel>{
    return this.httpClient.post<ProductoModel>(this.url, producto);
  }

  update(id?:string, producto?:ProductoModel):Observable<ProductoModel>{
    return this.httpClient.put<ProductoModel>(`${this.url}/${id}`, producto);
  }

  delete(id?:string):Observable<ProductoModel>{
    return this.httpClient.delete<ProductoModel>(`${this.url}/${id}`);
  }


}
