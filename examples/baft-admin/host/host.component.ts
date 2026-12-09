import {DOCUMENT} from '@angular/common';
import {Component, DestroyRef, computed, inject, signal} from '@angular/core';
import {BaftAppShell} from '../../../angular';
import {adminHref, adminSidebar, adminTitle, adminViews, type AdminView} from '../navigation';
import {AdminWorkspaceComponent} from '../workspace.component';

/** Optional Angular-only host: the same screens and store, without the documentation site's React shell. */
@Component({selector:'baft-admin-host',imports:[BaftAppShell,AdminWorkspaceComponent],template:`
  <baft-app-shell [groups]="sidebar().groups" [navigationLabel]="sidebar().label" [currentRoute]="hash()" [collapsibleNavigation]="true">
    <strong baftShellBrand lang="en">BaftAdmin</strong><span baftShellToolbar>{{english ? 'Simulation only' : 'محیط آزمایشی'}}</span>
    <article>@if (view();as page){<h1>{{page==='overview'?'BaftAdmin':title(page,english)}}</h1><baft-admin-workspace [view]="page" [english]="english"/>}
      @else {<h1>{{english?'Page not found':'صفحه پیدا نشد'}}</h1><a href="#/baft-admin">BaftAdmin</a>}
    </article>
  </baft-app-shell>`, styles:`article {padding:var(--ui-space-4); min-inline-size:0} :host {font-family:var(--ui-font-fa),sans-serif}`})
export class AdminHostComponent {
  private readonly doc=inject(DOCUMENT);
  readonly english=new URLSearchParams(this.doc.location.search).get('lang')==='en';
  protected readonly hash=signal(this.doc.location.hash || adminHref());
  protected readonly view=computed(()=> (Object.keys(adminViews) as AdminView[]).find(page=>adminHref(page)===this.hash()));
  protected readonly title=adminTitle;
  protected readonly sidebar=computed(()=>adminSidebar(this.english));
  constructor(){
    this.doc.documentElement.dir=this.english?'ltr':'rtl';this.doc.documentElement.lang=this.english?'en':'fa';
    const win=this.doc.defaultView; const update=()=>this.hash.set(this.doc.location.hash || adminHref());
    win?.addEventListener('hashchange',update);inject(DestroyRef).onDestroy(()=>win?.removeEventListener('hashchange',update));
  }
}
