import { HttpClient } from '@angular/common/http';

constructor(
 private http:HttpClient
){}

obtenerProductos(){
 return this.http.get<any[]>(
   'http://localhost:3000/productos'
 );
}