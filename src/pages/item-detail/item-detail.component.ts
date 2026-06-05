import {Component, DestroyRef, effect, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute} from '@angular/router';
import { ItemService } from '../../services/item.service';
import {filter, map, switchMap} from "rxjs";
import {toSignal} from "@angular/core/rxjs-interop";
import {FormControl, ReactiveFormsModule} from "@angular/forms";
import {Badge} from "../items/components/badge/badge";

@Component({
    selector: 'app-item-detail',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, Badge],
    templateUrl: './item-detail.component.html',
    styleUrls: ['./item-detail.component.scss']
})
export class ItemDetailComponent {
    private route = inject(ActivatedRoute);
    private itemService = inject(ItemService);
    protected quantity = new FormControl<number>(1, {nonNullable: true});
    private productId$ = this.route.params.pipe(
        map(params => Number(params['id'])),
        filter(id => !isNaN(id))
    );

    private product$ = this.productId$.pipe(
        switchMap(id => this.itemService.getItemById(id))
    );

    protected product = toSignal(this.product$, { initialValue: null });
    protected decreaseQty() {
        this.quantity.patchValue(this.quantity.value - 1);
    }
    protected increaseQty() {
        this.quantity.patchValue(this.quantity.value + 1);
    }
}
