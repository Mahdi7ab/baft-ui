import React from 'react';
export function BaftCapacityMeter({label,value,max=100}:{label:string;value:number;max?:number}) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const used = Math.max(0,Math.min(limit,Number.isFinite(value) ? value : 0));
  return <label className="bf-capacity">{label}<meter min={0} max={limit} value={used}/><bdi>{used} / {limit}</bdi></label>;
}
export function BaftKeyHint({keys,label}:{keys:readonly string[];label:string}) {
  return <span className="bf-key-hint">{label} <bdi dir="ltr">{keys.map((key,i)=><React.Fragment key={i}>{i > 0 && ' + '}<kbd>{key}</kbd></React.Fragment>)}</bdi></span>;
}
