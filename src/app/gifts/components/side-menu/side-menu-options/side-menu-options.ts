import {  Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption{
  label:string;
  sublabel:string;
  route:string;
  icon:string;
}

@Component({
  selector: 'gifts-side-menu-options',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './side-menu-options.html'
})
export class SideMenuOptions { 
  menuOptions:MenuOption[]=[
    {
        icon:'fa-solid fa-chart-line',
        label:'Trending',
        sublabel:'Gifts Pouplares',
        route:'/dashboard/trending'
    },
       {
        icon:'fa-solid fa-magnifying-glass',
        label:'Buscador',
        sublabel:'Buscar gifts',
        route:'/dashboard/search'
    }
  ]

}
