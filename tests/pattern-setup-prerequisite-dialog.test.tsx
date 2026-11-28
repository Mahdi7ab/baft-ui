import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { SetupPrerequisiteDialog } from '../react/patterns/setup-prerequisite-dialog';
test('setup and dismissal are separate owner-handled intents', () => {
  const intents: string[] = [];
  const view = SetupPrerequisiteDialog({detail:'Add a supplier', requiredStep:'supplier',
    onSetup:step => intents.push(step), onDismiss:() => intents.push('later')});
  assert.match(html(view), /Add a supplier/);
  const [later,setup] = view.props.children[1].props.children;
  later.props.onClick(); setup.props.onClick();
  assert.deepEqual(intents,['later','supplier']);
});
