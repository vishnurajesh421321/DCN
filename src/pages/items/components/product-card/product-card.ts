import { Component, input } from "@angular/core";
import { Item } from "../../models/items.interface";
import { RouterLink } from "@angular/router";
import { Badge } from "../badge/badge";

@Component({
  selector: "app-product-card",
  imports: [RouterLink, Badge],
  templateUrl: "./product-card.html",
  styleUrl: "./product-card.scss",
})
export class ProductCard {
  product = input.required<Item>();
}
