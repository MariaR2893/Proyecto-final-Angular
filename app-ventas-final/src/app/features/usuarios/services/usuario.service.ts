import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { UsuarioModel } from "../model/usuario.model";
import { environment } from "../../../../environments/environment.development";

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {

  //url='http://localhost:3000/usuarios';
  url=`${environment.API_BASE}/usuarios`

  private readonly httpClient= inject(HttpClient)

  list():Observable<UsuarioModel[]>{
    return this.httpClient.get<UsuarioModel[]>(this.url);
  }

   buscar(apellidoPaterno:string):Observable<UsuarioModel[]>{
    const url_local =`${this.url}?apellido_paterno_like=${apellidoPaterno}`
    console.log(url_local)
    return this.httpClient.get<UsuarioModel[]>(url_local);
  }

  findById(id?:string):Observable<UsuarioModel>{
    return this.httpClient.get<UsuarioModel>(`${this.url}/${id}`);
  }

  save(usuario:UsuarioModel):Observable<UsuarioModel>{
    return this.httpClient.post<UsuarioModel>(this.url, usuario);
  }

  update(id?:string, usuario?:UsuarioModel):Observable<UsuarioModel>{
    return this.httpClient.put<UsuarioModel>(`${this.url}/${id}`, usuario);
  }

  delete(id?:string):Observable<UsuarioModel>{
    return this.httpClient.delete<UsuarioModel>(`${this.url}/${id}`);
  }

}
