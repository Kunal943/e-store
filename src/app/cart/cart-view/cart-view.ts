import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CartService } from '../cart-service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-cart-view',
  standalone: false,
  templateUrl: './cart-view.html',
  styleUrl: './cart-view.css',
})
export class CartView implements OnInit {

  cartItems: Product[] = [];
  totalPrice: number = 0;
  checkoutProducts: Product[] = [];

  constructor(
    private cartService: CartService,
    private cdRef: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.cartService.getCartItems().subscribe(data => {
      this.cartItems = data;
      this.totalPrice = this.getTotalPrice();
      this.cdRef.markForCheck();
    });
  }

  getTotalPrice(): number {
    let total = 0;
    for (let item of this.cartItems){
      total += item.price;
    }
    return total
  }

  clearCart(): void {
    this.cartService.clearCart().subscribe();
    this.cdRef.markForCheck();
  }

  checkout(): void {
    this.cartService.checkoutCart(this.cartItems).subscribe();
  }

}
