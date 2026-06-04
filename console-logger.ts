import { Injectable } from '@angular/core';
import { Logger } from './logger';

@Injectable()
export class ConsoleLogger extends Logger {

  log(mensaje:string){
    console.log(mensaje);
  }
}