import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { SmartGuideAssistant } from '../react/navigation/smart-guide-assistant';

test('guide separates the welcome, action and tour states', () => {
  assert.match(html(<SmartGuideAssistant welcome="Welcome"/>), /Welcome/);
  const props = {open:true, welcome:'Welcome', actions:[{id:'new',label:'Create shop'}]};
  const home = html(<SmartGuideAssistant {...props}/>);
  assert.match(home, /Create shop/); assert.match(home, /type="submit" disabled/); assert.doesNotMatch(home, /Welcome/);
  const tour = html(<SmartGuideAssistant {...props} voiceEnabled listening onVoiceToggle={() => {}} step={{position:2,total:2,title:'Done',description:'Finished'}}/>);
  assert.match(tour, /2 \/ 2/); assert.match(tour, /aria-pressed="true"/); assert.doesNotMatch(tour, /Create shop|مرحله بعد/);
});

test('unsupported intents do not expose enabled controls', () => {
  const view = html(<SmartGuideAssistant open command="orders"/>);
  assert.match(view, /type="submit" disabled/);
});
