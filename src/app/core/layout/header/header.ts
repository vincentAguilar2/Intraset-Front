import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideBell,
  LucideSun,
  LucideMoon,
  LucideChevronDown,
  LucideSearch,
  LucideFileText,
  LucideSettings,
  LucideLogOut,
} from '@lucide/angular';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideBell,
    LucideSun,
    LucideMoon,
    LucideChevronDown,
    LucideSearch,
    LucideFileText,
    LucideSettings,
    LucideLogOut,
  ],
  templateUrl: './header.html',
})
export class Header {
  isDark = signal(document.documentElement.dataset['theme'] === 'night');

  toggleTheme() {
    const next = this.isDark() ? 'light' : 'night';
    document.documentElement.dataset['theme'] = next;
    this.isDark.set(next === 'night');
  }
}
