import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../product/product.service';
import { CartService } from '../cart/cart-service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  sortOrder: string = '';

  constructor(
    private productService: ProductService,
    private cdRef:ChangeDetectorRef,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.filteredProducts = data;
      this.cdRef.markForCheck();
    });
  
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product).subscribe({
      next: () => {
        this.snackBar.open("Product added to cart","",{
          duration: 2000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        })
      }
    });
  }

  applyFilter(event: Event) {
    let searchTerm = (event.target as HTMLInputElement).value;
    this.filteredProducts = this.products.filter(product => product.name.toLowerCase().includes(searchTerm));
    this.sortProducts(this.sortOrder);
  }

  sortProducts(sortValue: string){
    this.sortOrder = sortValue;
    if(this.sortOrder === 'priceLowToHigh'){
      this.filteredProducts.sort((a,b) => a.price - b.price);
    }else if(this.sortOrder === 'priceHighToLow'){
      this.filteredProducts.sort((a,b) => b.price - a.price);
    }
  }
}
