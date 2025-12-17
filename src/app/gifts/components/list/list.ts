import {  Component, input } from '@angular/core';
import { ListItem } from './list-item/list-item';

@Component({
  selector: 'gifts-list',
  imports: [ListItem],
  templateUrl: './list.html'
})
export class List { 
  gifts=input.required<string[]>();
}
