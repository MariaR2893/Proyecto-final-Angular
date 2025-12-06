import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoriaModel } from '../model/categoria.model';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  //url = 'http://localhost:3000/categorias';

  url=`${environment.API_BASE}/categorias`

  private readonly httpClient = inject(HttpClient);

  list(): Observable<CategoriaModel[]> {
    return this.httpClient.get<CategoriaModel[]>(this.url);
  }
   buscar(descripcion:string):Observable<CategoriaModel[]>{
    const url_local =`${this.url}?descripcion_like=${descripcion}`
    console.log(url_local)
    return this.httpClient.get<CategoriaModel[]>(url_local);
  }

  findById(id?: string): Observable<CategoriaModel> {
    return this.httpClient.get<CategoriaModel>(`${this.url}/${id}`);
  }

   save(categoria:CategoriaModel):Observable<CategoriaModel>{
    return this.httpClient.post<CategoriaModel>(this.url, categoria);
  }

  update(id?:string, categoria?:CategoriaModel):Observable<CategoriaModel>{
    return this.httpClient.put<CategoriaModel>(`${this.url}/${id}`, categoria);
  }

  delete(id?:string):Observable<CategoriaModel>{
    return this.httpClient.delete<CategoriaModel>(`${this.url}/${id}`/*this.url+'/'+id*/);
  }
}
