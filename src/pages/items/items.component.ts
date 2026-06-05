import {Component, computed, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemService } from '../../services/item.service';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ProductCard} from "./components/product-card/product-card";
import { toSignal} from "@angular/core/rxjs-interop";
import {debounceTime, startWith} from "rxjs";
import {Item} from "./models/items.interface";

@Component({
    selector: 'app-item-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ProductCard, ReactiveFormsModule],
    templateUrl: './items.component.html',
    styleUrl: './items.component.scss'
})
export class ItemsComponent {
    private itemService = inject(ItemService);
    public filter = new FormControl<string>('', {nonNullable: true});
    public inStockOnly = new FormControl<boolean>(false, {nonNullable: true});
    private filter$ = this.filter.valueChanges.pipe(startWith(this.filter.value), debounceTime(200));
    private inStockOnly$ = this.inStockOnly.valueChanges.pipe(startWith(this.inStockOnly.value));
    private filterSignal = toSignal(this.filter$, { initialValue: '' });
    private inStockSignal = toSignal(this.inStockOnly$, { initialValue: false });
    private allProducts = toSignal(this.itemService.getItems(), { initialValue: [] as Item[] });
    protected products = computed(() => {
        const items = this.allProducts();
        const search = this.filterSignal().toLowerCase();
        const inStock = this.inStockSignal();
        return items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(search);
            const matchesStock = !inStock || item.inStock;
            return matchesSearch && matchesStock;
        });
    });


}
