/** Initial defaults and event snapshots; the browser owns the live disclosure state. */
export function createAccordionDisclosure(
  items: readonly {id: string}[],
  defaultOpenIds: readonly string[],
  multiple: boolean,
) {
  const requested = new Set(defaultOpenIds);
  const matching = items.filter(item => requested.has(item.id));
  const initial = new Set((multiple ? matching : matching.slice(0, 1)).map(item => item.id));
  let reported: ReadonlySet<Element> | undefined;

  return {
    isInitiallyOpen: (id: string) => initial.has(id),
    readChange(group: Element): string[] | undefined {
      // Read only direct children, so nested accordions are independent.
      const openItems = Array.from(group.children).flatMap(item => {
        const id = item.getAttribute('data-baft-accordion-id');
        return item.hasAttribute('open') && id !== null ? [{item, id}] : [];
      });
      // Compare element identity after mount: a removed and reinserted ID is a new disclosure.
      const previous = reported;
      const unchanged = previous
        ? openItems.length === previous.size && openItems.every(({item}) => previous.has(item))
        : openItems.length === initial.size && openItems.every(({id}) => initial.has(id));
      // A single-mode switch can produce two native toggle events. Report the net state once.
      reported = new Set(openItems.map(({item}) => item));
      if (!unchanged) return openItems.map(({id}) => id);
    },
  };
}
