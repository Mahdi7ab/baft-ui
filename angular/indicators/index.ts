import {Component, computed, input} from '@angular/core';
@Component({selector:'baft-capacity-meter',standalone:true,template:`<label class="bf-capacity">{{label()}}<meter min="0" [max]="limit()" [value]="used()"></meter><bdi>{{used()}} / {{limit()}}</bdi></label>`})
export class BaftCapacityMeterComponent {
  readonly label=input.required<string>(); readonly value=input.required<number>(); readonly max=input(100);
  protected readonly limit=computed(()=>Number.isFinite(this.max()) && this.max()>0 ? this.max() : 100);
  protected readonly used=computed(()=>Math.max(0,Math.min(this.limit(),Number.isFinite(this.value()) ? this.value() : 0)));
}
@Component({selector:'baft-key-hint',standalone:true,template:`<span class="bf-key-hint">{{label()}} <bdi dir="ltr">@for (key of keys(); track $index) { @if ($index) { + }<kbd>{{key}}</kbd> }</bdi></span>`})
export class BaftKeyHintComponent { readonly label=input.required<string>(); readonly keys=input.required<readonly string[]>(); }
