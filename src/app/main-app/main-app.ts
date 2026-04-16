import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-main-app',
  imports: [RouterLink, RouterModule],
  templateUrl: './main-app.html',
  styleUrl: './main-app.scss',
})
export class MainApp {

}
