import {onBeforeUnmount, onMounted, type Ref} from 'vue';
import {observeNavigationPanel} from '../../shared/navigation/position';

export function usePanelPosition(root: Readonly<Ref<HTMLElement | null | undefined>>) {
  let dispose: (() => void) | undefined;
  onMounted(() => { if (root.value) dispose = observeNavigationPanel(root.value); });
  onBeforeUnmount(() => dispose?.());
}
