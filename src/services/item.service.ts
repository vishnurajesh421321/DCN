import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable, map, of} from 'rxjs';
import {Item} from "../pages/items/models/items.interface";

@Injectable({ providedIn: 'root' })
export class ItemService {
    private readonly url = 'assets/items.json';

    constructor(private http: HttpClient) {}

    public getItems(): Observable<Item[]> {
        // TODO: Implement and return data from JSON file
        return this.http.get<Item[]>(this.url);
    }

    public getItemById(id: number): Observable<Item | undefined> {
        // TODO: Implement and return specific Item data from JSON file
        return this.getItems()
            .pipe(map(items => items.find(item => item.id === id)));
    }
}
