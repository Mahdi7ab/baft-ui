import {defineComponent, h, ref} from 'vue';
import {BaftAvatarGroup, BaftFileList, type BaftFileListItem} from '../../vue';

export function fileListAvatarDemos(english: boolean) {
  const lang = english ? 'en' : 'fa', dir = english ? 'ltr' : 'rtl';
  const title = english ? 'File status' : 'وضعیت فایل‌ها';
  const team = english ? 'Team members' : 'اعضای تیم';
  const names = english ? ['Sara Rezaei', 'Amir Karimi', 'Mina Ahmadi', 'Ali Nouri'] : ['سارا رضایی', 'امیر کریمی', 'مینا احمدی', 'علی نوری'];
  const initial: BaftFileListItem[] = [
    {id: '1', name: 'invoice.pdf', size: 245000, status: 'uploading', progress: 64},
    {id: '2', name: 'receipt.pdf', size: 82000, status: 'error', error: english ? 'Connection lost.' : 'ارتباط قطع شد.'},
  ];
  const members = names.map((name, index) => ({id: String(index + 1), name}));
  return {
    'file-list': {
      component: defineComponent({name: 'FileListDemo', setup() {
        const files = ref(initial.map(file => ({...file})));
        const remove = (id: string) => {files.value = files.value.filter(file => file.id !== id);};
        const retry = (id: string) => {files.value = files.value.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file);};
        return () => h('div', {dir, lang}, [h(BaftFileList, {items: files.value, label: title, locale: lang,
          removable: true, retryable: true, onRemove: remove, onRetry: retry})]);
      }}),
      code: `<script setup lang="ts">
import {ref} from 'vue';
import {BaftFileList, type BaftFileListItem} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const files = ref<BaftFileListItem[]>(${JSON.stringify(initial, null, 2)});
function remove(id: string) {files.value = files.value.filter(file => file.id !== id);}
function retry(id: string) {files.value = files.value.map(file => file.id === id ? {...file, status: 'uploading', progress: 0, error: undefined} : file);}
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftFileList :items="files" label="${title}" locale="${lang}" removable retryable @remove="remove" @retry="retry" />
  </div>
</template>`,
    },
    'avatar-group': {
      component: defineComponent({name: 'AvatarGroupDemo', setup() {
        return () => h('div', {dir, lang}, [h(BaftAvatarGroup, {members, maxVisible: 3, label: team, locale: lang})]);
      }}),
      code: `<script setup lang="ts">
import {BaftAvatarGroup} from '../baft-ui/vue';
import '../baft-ui/styles/vue.css';

const members = ${JSON.stringify(members, null, 2)};
</script>

<template>
  <div dir="${dir}" lang="${lang}">
    <BaftAvatarGroup :members="members" :max-visible="3" label="${team}" locale="${lang}" />
  </div>
</template>`,
    },
  };
}
