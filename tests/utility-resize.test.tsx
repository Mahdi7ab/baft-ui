import test from 'node:test';
import assert from 'node:assert/strict';
import { observeBaftSize } from '../shared/utilities/resize';
test('resize observer reads the target realm and ignores unrelated or stale callbacks',()=>{
 let notify!: (entries: unknown[])=>void; let watched: unknown, disconnected=false;
 class Fake { constructor(cb:typeof notify){notify=cb} observe(el:unknown){watched=el} disconnect(){disconnected=true} }
 const target={ownerDocument:{defaultView:{ResizeObserver:Fake}}} as unknown as Element;
 const seen:unknown[]=[];const stop=observeBaftSize(target, size=>seen.push(size)); assert.equal(watched,target);
 const entry={target, contentRect:{width:0,height:42}};notify([{...entry,target:{}}]);notify([entry]);stop();notify([entry]);
 assert.equal(disconnected,true);assert.deepEqual(seen,[{width:0,height:42}]);observeBaftSize({} as Element,()=>assert.fail())();
});
