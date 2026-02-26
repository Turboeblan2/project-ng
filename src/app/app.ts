import { Component, Inject, Injectable, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface MyType{
  name: string;
  age: number;
}

@Injectable({providedIn:'root'})
class DI{
  name: string = 'Piotr';
  method1(){
    console.log('Method 1 called');
  }
}

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App{
  constructor(public readonly di: DI){}
  ngOnInit(person: MyType){
      this.di.method1();
  }

  abc(person: MyType): string{
    return `Name: ${person.name}, Age: ${person.age}`;
  }
}
const di = new DI();
const a = new App(di);
a.di.method1();
a.abc({name: 'John', age: 30});