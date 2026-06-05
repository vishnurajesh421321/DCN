import {Component, input} from '@angular/core';
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-badge',
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
  imports: [
    NgClass
  ]
})
export class Badge {
   inStock = input(false)
}
