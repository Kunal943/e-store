import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartView } from './cart-view/cart-view';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';



@NgModule({
  declarations: [
    CartView
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatListModule
  ]
})
export class CartModule { }
