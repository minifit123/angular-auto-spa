import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Footer } from './core/footer/footer';
import { CarList } from './features/cars/car-list/car-list';

@Component({
  selector: 'auto-root',
  imports: [RouterOutlet, Header, Footer, CarList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
