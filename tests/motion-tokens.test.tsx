import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {h} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {Button} from '../react/primitives';
import {Button as VueButton} from '../vue/forms';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

const sheet = (name: string) => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8');

test('motion durations inherit local overrides, retain legacy fallbacks and respect reduced motion',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const buttons = renderToStaticMarkup(<Button loading>Save</Button>) + await renderToString(h(VueButton, {loading: true}));
    const fixture = `<style id="tokens">${sheet('tokens')}</style><style>${sheet('react')}</style>
      <style>${sheet('feedback')}</style><style>${sheet('chart')}</style><main>${buttons}
      <div class="bf-busy-status"><span>Loading</span></div>
      <div class="bf-chart" data-animated><div class="bf-chart-plot"><svg><rect data-mark /></svg></div></div></main>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const media = (value: string) => send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value}]});
    const durations = () => evaluate(`(() => {
      const styles = (selector, property) => Array.from(document.querySelectorAll(selector), el => getComputedStyle(el)[property]);
      return [...styles('.bf-button', 'transitionDuration'), ...styles('.bf-spinner', 'animationDuration'),
        getComputedStyle(document.querySelector('.bf-busy-status span'), '::before').animationDuration,
        ...styles('[data-mark]', 'transitionDuration'), ...styles('svg', 'animationDuration')];
    })()`);
    await media('no-preference');
    const defaults = ['0.15s, 0.15s', '0.15s, 0.15s', '0.75s', '0.75s', '1s', '0.14s, 0.14s, 0.14s', '0.36s'];
    const tokens = ['control', 'spinner', 'busy', 'mark'].map(role => '--ui-motion-duration-' + role);
    assert.deepEqual(await evaluate(`${JSON.stringify(tokens)}.map(t => getComputedStyle(document.documentElement).getPropertyValue(t).trim())`),
      ['150ms', '750ms', '1s', '140ms']);
    assert.deepEqual(await durations(), defaults);
    await evaluate(`document.querySelector('#tokens').sheet.disabled = true`);
    assert.deepEqual(await durations(), defaults, 'older hosts without the token definitions');
    await evaluate(`document.querySelector('#tokens').sheet.disabled = false;
      ${JSON.stringify(tokens)}.forEach((t, i) => document.querySelector('main').style.setProperty(t, (i + 2) + 's'))`);
    assert.deepEqual(await durations(), ['2s, 2s', '2s, 2s', '3s', '3s', '4s', '5s, 5s, 5s', '0.36s']);
    await media('reduce');
    assert.deepEqual(await durations(), Array(7).fill('0s'));
  }));


test('chart reveal duration is scoped to opt-in charts and respects reduced motion',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    const token = '--ui-motion-duration-chart-reveal';
    const chart = (animated: boolean) => `<div class="bf-chart" ${animated ? 'data-animated' : ''}>
      <div class="bf-chart-plot"><svg></svg></div></div>`;
    const fixture = `<style id="tokens">${sheet('tokens')}</style><style>${sheet('chart')}</style>
      <main>${chart(true)}${chart(false)}</main>${chart(true)}`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const media = (value: string) => send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value}]});
    const reveals = () => evaluate(`Array.from(document.querySelectorAll('.bf-chart-plot svg'), el => {
      const {animationName, animationDuration} = getComputedStyle(el);
      return [animationName, animationDuration];
    })`);
    const override = (duration: string) => evaluate(`document.querySelector('main').style.setProperty('${token}', '${duration}')`);
    const defaultReveal = ['bf-chart-reveal', '0.36s'];
    const noReveal = ['none', '0s'];

    await media('no-preference');
    assert.equal(await evaluate(`getComputedStyle(document.documentElement).getPropertyValue('${token}').trim()`), '360ms');
    assert.deepEqual(await reveals(), [defaultReveal, noReveal, defaultReveal]);
    await evaluate(`document.querySelector('#tokens').sheet.disabled = true`);
    assert.deepEqual(await reveals(), [defaultReveal, noReveal, defaultReveal], 'older hosts without the token definition');
    await evaluate(`document.querySelector('#tokens').sheet.disabled = false`);
    await override('600ms');
    assert.deepEqual(await reveals(), [['bf-chart-reveal', '0.6s'], noReveal, defaultReveal]);
    await override('0ms');
    assert.deepEqual(await reveals(), [['bf-chart-reveal', '0s'], noReveal, defaultReveal]);
    await override('600ms');
    await media('reduce');
    assert.deepEqual(await reveals(), [noReveal, noReveal, noReveal]);
  }));
