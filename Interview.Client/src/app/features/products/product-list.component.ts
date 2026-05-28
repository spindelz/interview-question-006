import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService, ProductItem } from '../../core/services/product.service';
import { NgxBarcode6 } from 'ngx-barcode6';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgxBarcode6],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly productService = inject(ProductService);

  protected readonly productList = signal<ProductItem[]>([]);
  protected readonly isDeleteModalVisible = signal(false);
  protected readonly selectedProduct = signal<ProductItem | null>(null);
  protected readonly isAlertModalVisible = signal(false);
  protected readonly alertMessage = signal('');
  protected readonly hyphenPattern = /-/g;
  protected readonly productForm = this.formBuilder.group({
    productCode: ['', [
      Validators.required,
      Validators.pattern(/^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/)
    ]]
  });

  ngOnInit(): void {
    this.refreshProducts();
  }

  protected refreshProducts(): void {
    this.productService.fetchProducts().subscribe(products => {
      this.productList.set(products || []);
    });
  }

  protected formatProductCodeInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const value = inputElement.value.toUpperCase().replace(/[^0-9A-Z]/g, '');

    let formatted = '';
    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += '-';
      }
      formatted += value[i];
    }

    this.productCodeControl?.setValue(formatted, { emitEvent: false });
  }

  protected isFieldInvalid(controlName: string): boolean {
    const control = this.productForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  protected getProductCodeErrorMessage(): string {
    const control = this.productCodeControl;
    if (control?.hasError('required')) return 'Product code is required';
    if (control?.hasError('pattern')) return 'Format must be XXXX-XXXX-XXXX-XXXX (Alphanumeric)';
    return '';
  }

  protected submitProduct(): void {
    if (this.productForm.valid) {
      const productToCreate: ProductItem = {
        productCode: this.productCodeControl?.value || ''
      };

      this.productService.createProduct(productToCreate).subscribe({
        next: () => {
          this.refreshProducts();
          this.productForm.reset();
        },
        error: error => {
          console.error('Error adding product', error);
          this.showErrorAlert('Error adding product. Please check connection and try again.');
        }
      });
    }
  }

  protected openDeleteModal(product: ProductItem): void {
    this.selectedProduct.set(product);
    this.isDeleteModalVisible.set(true);
  }

  protected closeDeleteModal(): void {
    this.isDeleteModalVisible.set(false);
    this.selectedProduct.set(null);
  }

  protected confirmDeleteProduct(): void {
    const product = this.selectedProduct();
    if (product?.id) {
      this.productService.removeProduct(product.id).subscribe({
        next: () => {
          this.refreshProducts();
          this.closeDeleteModal();
        },
        error: error => {
          console.error('Error deleting product', error);
          this.closeDeleteModal();
          this.showErrorAlert('Error deleting product. Please try again.');
        }
      });
    }
  }

  protected closeAlertModal(): void {
    this.isAlertModalVisible.set(false);
  }

  private get productCodeControl() {
    return this.productForm.get('productCode');
  }

  private showErrorAlert(message: string): void {
    this.alertMessage.set(message);
    this.isAlertModalVisible.set(true);
  }
}
