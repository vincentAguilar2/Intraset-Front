import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Clock, Bell, Search } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
  readonly Clock = Clock;
  readonly Bell = Bell;
  readonly Search = Search;
}
