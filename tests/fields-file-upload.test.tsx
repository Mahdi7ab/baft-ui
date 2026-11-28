import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftFileUpload} from '../react/fields';
import {addFiles} from '../shared/fields/files';
const file = (name:string,type='image/png',bytes=2) => new File([new Uint8Array(bytes)],name,{type,lastModified:1});
test('enforce cumulative size, count, MIME and repeat picks while accepting valid siblings', () => {
  const existing=[file('a')], next=file('b');
  const result=addFiles(existing,[file('a'),file('exe','text/plain'),file('big','image/png',5),next,file('c')],{maxFiles:2,maxBytes:4,allowedTypes:['IMAGE/*']});
  assert.deepEqual(result.files,[...existing,next]); assert.equal(result.errors.length,4); assert.equal(existing.length,1);
});
test('render selection as a labelled native picker and list removable file names', () => {
  const html=renderToStaticMarkup(<BaftFileUpload label="Files" value={[file('receipt.png')]} allowedTypes={['image/*']} onChange={()=>{}}/>);
  assert.match(html,/type="file"/); assert.match(html,/accept="image\/\*"/); assert.match(html,/aria-label="حذف receipt.png"/);
});
