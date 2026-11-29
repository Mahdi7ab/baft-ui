import type {Component} from 'vue';
import {VueMount} from './vue-mount';
import '../styles/vue.css';

export default function VueExample({component}: {component: Component}) {
  return <div className="ref-docs-example ref-docs-vue-example">
    <div className="ref-docs-vue-preview"><VueMount component={component} /></div>
  </div>;
}
