import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { VentaModel } from "../model/venta.model";
import { environment } from "../../../../environments/environment.development";

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  //url = 'http://localhost:3000/ventas';

  url=`${environment.API_BASE}/ventas`

  private readonly httpClient = inject(HttpClient);

  list(): Observable<VentaModel[]> {
    return this.httpClient.get<VentaModel[]>(this.url);
  }
/*    buscar(descripcion:string):Observable<VentaModel[]>{
    const url_local =`${this.url}?descripcion_like=${descripcion}`
    console.log(url_local)
    return this.httpClient.get<VentaModel[]>(url_local);
  } */

  findById(id?: string): Observable<VentaModel> {
    return this.httpClient.get<VentaModel>(`${this.url}/${id}`);
  }

   save(venta:VentaModel):Observable<VentaModel>{
    return this.httpClient.post<VentaModel>(this.url, venta);
  }

  update(id?:string, venta?:VentaModel):Observable<VentaModel>{
    return this.httpClient.put<VentaModel>(`${this.url}/${id}`, venta);
  }

  delete(id?:string):Observable<VentaModel>{
    return this.httpClient.delete<VentaModel>(`${this.url}/${id}`/*this.url+'/'+id*/);
  }
}
