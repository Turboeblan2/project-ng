import { Routes } from '@angular/router';
import { MainApp } from './main-app/main-app';
import { Test } from './test/test';

export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'main-app'},
    {path: 'main-app', component: MainApp},
    {path: 'test/:idUser/:name', component: Test}
];
