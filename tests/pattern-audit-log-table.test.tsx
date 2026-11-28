import React from 'react';
import { renderToStaticMarkup as html } from 'react-dom/server';
import assert from 'node:assert/strict';
import test from 'node:test';
import { AuditLogTable } from '../react/patterns/audit-log-table';
test('loading takes precedence over error and errors can be retried', () => {
  assert.doesNotMatch(html(<AuditLogTable isLoading hasError/>), /alert|button/);
  assert.match(html(<AuditLogTable hasError onRetry={() => {}}/>), /role="alert".*button/);
  assert.match(html(<AuditLogTable emptyMessage="No activity"/>), /No activity/);
});
test('management and level columns are opt-in; timestamps can be formatted by the owner', () => {
  const entries = [{id:1,actorDisplayName:'',action:'Add',route:'/orders',httpMethod:'POST',occurredAt:'now',
    durationMilliseconds:1200,statusCode:403,workspaceName:'North',level:'warning'}];
  const markup = html(<AuditLogTable entries={entries} managementMode showLevel formatDate={() => 'formatted'}/>);
  for (const text of ['403','1.2','North','formatted','هشدار','کاربر سیستم']) assert.ok(markup.includes(text));
  assert.doesNotMatch(html(<AuditLogTable entries={entries}/>),/403|North|هشدار/);
});
