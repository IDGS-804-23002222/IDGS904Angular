import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})



export class App {
  protected readonly title = signal('Karla');
  Saludo = 'Hola Mundo'

  pelicula = {
    titulo:'Spiderman',
    fechaLanzamiento: new Date(),
    precio:123.33
  }

  duplicaNumero(valor:number):number{
    return valor *2
  }
}