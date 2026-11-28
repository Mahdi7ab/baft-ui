import React from "react";
import { renderToStaticMarkup as html } from "react-dom/server";
import assert from "node:assert/strict";
import test from "node:test";
import {
  Button,
  DataState,
  FormField,
  Input,
  StatCard,
  ActionCard,
  StatusBadge,
} from "../react/index";
test("loading buttons are disabled and never submit by default", () => {
  const s = html(<Button loading>Save</Button>);
  for (const part of ['type="button"', "disabled", 'aria-busy="true"', "Save"])
    assert.ok(s.includes(part));
});
test("field connects label, hint and validation to its native input", () => {
  const s = html(
    <FormField
      id="name"
      label="Name"
      required
      hint="Public name"
      error="Enter a name"
    >
      {(attrs) => <Input {...attrs} />}
    </FormField>,
  );
  for (const part of [
    'for="name"',
    'aria-describedby="name-hint name-error"',
    'aria-invalid="true"',
    'role="alert"',
    "required",
  ])
    assert.ok(s.includes(part));
});
test("ready state is silent; retry exists only for recoverable errors", () => {
  assert.equal(html(<DataState />), "");
  for (const state of ["empty", "loading", "error"] as const)
    assert.equal(
      html(<DataState state={state} onRetry={() => {}} />).includes("<button"),
      state === "error",
    );
});
test("zero remains data rather than missing", () => {
  assert.match(html(<StatCard title="Orders" value={0} />), />0</);
  assert.match(html(<StatCard title="Orders" value={null} />), /—/);
});
test("disabled navigation does not expose a link", () =>
  assert.doesNotMatch(
    html(<ActionCard title="Open" href="/orders" disabled />),
    /href=/,
  ));
test("status is communicated in text", () =>
  assert.match(
    html(<StatusBadge tone="warning" label="Pending" />),
    />Pending</,
  ));
