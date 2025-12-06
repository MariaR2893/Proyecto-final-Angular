import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ClienteModel } from "../model/cliente.model";
import { Observable } from "rxjs";
import { environment } from "../../../../environments/environment.development";

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  //url='http://localhost:3000/clientes';
  url=`${environment.API_BASE}/clientes`;

  private readonly httpClient= inject(HttpClient)

  list():Observable<ClienteModel[]>{
    return this.httpClient.get<ClienteModel[]>(this.url);
  }

   buscar(nombre:string):Observable<ClienteModel[]>{
    const url_local =`${this.url}?nombre_like=${nombre}`
    console.log(url_local)
    return this.httpClient.get<ClienteModel[]>(url_local);
  }

  findById(id?:string):Observable<ClienteModel>{
    return this.httpClient.get<ClienteModel>(`${this.url}/${id}`);
  }

  save(cliente:ClienteModel):Observable<ClienteModel>{
    return this.httpClient.post<ClienteModel>(this.url, cliente);
  }

  update(id?:string, cliente?:ClienteModel):Observable<ClienteModel>{
    return this.httpClient.put<ClienteModel>(`${this.url}/${id}`, cliente);
  }

  delete(id?:string):Observable<ClienteModel>{
    return this.httpClient.delete<ClienteModel>(`${this.url}/${id}`);
  }

}
