import {  Component } from '@angular/core';
import { SideMenuOptions } from './side-menu-options/side-menu-options';
import { SideMenuHeaderr } from './side-menu-headerr/side-menu-headerr';

@Component({
  selector: 'gifts-side-menu',
  imports: [SideMenuOptions,SideMenuHeaderr,],
  templateUrl: './side-menu.html'
})
export class SideMenu { }
