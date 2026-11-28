import {Component, computed, input, linkedSignal, output} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';

@Component({selector: 'baft-avatar', standalone: true, imports:[NgTemplateOutlet], template: `
  <ng-template #face>@if (imageUrl() && !failed()) { <img [src]="imageUrl()" alt="" (error)="failed.set(true)"> }
    @else { <span aria-hidden="true">{{initials() || '•'}}</span> }</ng-template>
  @if (clickable()) { <button type="button" class="bf-avatar" [attr.aria-label]="name()" (click)="avatarClick.emit()"><ng-container [ngTemplateOutlet]="face"/></button> }
  @else { <span class="bf-avatar" role="img" [attr.aria-label]="name()"><ng-container [ngTemplateOutlet]="face"/></span> }`})
export class BaftAvatarComponent {
  readonly name = input.required<string>();
  readonly imageUrl = input('');
  readonly clickable = input(false);
  readonly avatarClick = output<void>();
  protected readonly failed = linkedSignal({source: this.imageUrl, computation: () => false});
  protected readonly initials = computed(() => this.name().trim().split(/\s+/).slice(0,2).map(word => Array.from(word)[0]).join(''));
}
@Component({selector: 'baft-count-badge', standalone: true, template: `
  @if (visible()) { <span class="bf-count-badge"><bdi aria-hidden="true">{{text()}}</bdi><span class="bf-count-value">{{count()}}</span></span> }`})
export class BaftCountBadgeComponent {
  readonly count = input.required<number>();
  readonly max = input(99);
  readonly showZero = input(false);
  protected readonly visible = computed(() => Number.isSafeInteger(this.count()) && this.count() >= 0 && (this.showZero() || this.count() > 0));
  protected readonly text = computed(() => Number.isSafeInteger(this.max()) && this.max() >= 0 && this.count() > this.max() ? `${this.max()}+` : this.count());
}
@Component({selector:'baft-card', standalone:true, template:`
  <section class="bf-presentation-card">@if (cardTitle()) { <h2>{{cardTitle()}}</h2> }<ng-content/></section>`})
export class BaftCardComponent { readonly cardTitle = input(''); }
