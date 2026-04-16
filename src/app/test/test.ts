import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-test',
  imports: [RouterLink, RouterModule],
  templateUrl: './test.html',
  styleUrl: './test.scss',
})

export class Test {
  private router;
  private userId: number | null | string = 0;
  private name: string | null;
  constructor() {
    this.router = inject(ActivatedRoute);
    this.userId = this.router.snapshot.paramMap.get('idUser');
    this.name = this.router.snapshot.paramMap.get('name');
    console.log(this.userId);
    console.log(this.name);
  }
  
}
