import { Component} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App{
  imie: string = '';
send(form: NgForm){
  this.imie = form.value.name;
}
}
