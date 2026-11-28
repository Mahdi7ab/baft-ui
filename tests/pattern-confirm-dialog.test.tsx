import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { ConfirmDialog } from '../react/patterns/confirm-dialog';
test('confirmation preserves zero threshold, optional previews and both decisions', () => {
  const decisions: boolean[] = [];
  const ui = ConfirmDialog({data: {title:'Confirm', message:'Update?', thresholdPercent:0,
    codeChanges:[{productId:1,productName:'Widget',newCode:'A23'}]}, onResult:v => decisions.push(v)});
  const markup = html(ui);
  assert.match(markup, /0٪/); assert.match(markup, /A23/); assert.match(markup, /بدون کد/);
  assert.doesNotMatch(markup, /قیمت جدید/);
  const actions = ui.props.children.at(-1).props.children;
  actions.forEach((action: React.ReactElement<any>) => action.props.onClick());
  assert.deepEqual(decisions, [false,true]);
});
