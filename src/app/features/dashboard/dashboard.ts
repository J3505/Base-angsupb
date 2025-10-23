import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
   @Input() active: boolean = false;
  // <span class="icon-[ic--baseline-18mp]"></span>
//class="shrink-0 w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
  items = [
    {label:"Dashboard",icon:"icon-[mdi--view-dashboard]", route:"" },
    {label:"Settings", icon:"icon-[mdi--settings]", route:"/dasborad" },
    {label:"Earnings", icon:"icon-[mdi--currency-usd-circle-outline]", route:"/dasborad" },
    {label:"Sign out", icon:"icon-[mdi--logout]", route:"/dasborad" },
  ]

}
