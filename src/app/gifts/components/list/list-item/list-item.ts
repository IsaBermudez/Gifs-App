import {  Component,input } from '@angular/core';

@Component({
  selector: 'gift-list-item',
  imports: [],
  templateUrl: './list-item.html'
})
export class ListItem { 
  imageUrl=input.required<string>();
}
