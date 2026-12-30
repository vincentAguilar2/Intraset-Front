import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Bell, Sun, Moon, ChevronDown, Search, FileText, Settings, LogOut } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
  readonly Bell = Bell;
  readonly Sun = Sun;
  readonly Moon = Moon;
  readonly ChevronDown = ChevronDown;
  readonly Search = Search;
  readonly FileText = FileText;
  readonly Settings = Settings;
  readonly LogOut = LogOut;

  isDark = signal(document.documentElement.dataset['theme'] === 'night');

  toggleTheme() {
    const next = this.isDark() ? 'light' : 'night';
    document.documentElement.dataset['theme'] = next;
    this.isDark.set(next === 'night');
  }
}
