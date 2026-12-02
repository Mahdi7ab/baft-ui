import {useId, useLayoutEffect, useRef, useState, useSyncExternalStore} from 'react';
import {BaftErrorSummary, Button, FormField, Input} from '../../../react';
import {createOrderWorkflow, errorItems, fields, focusWorkflow, productName, receiptDetails, workflowCopy as copy} from '../order-workflow';

export function OrderWorkflow() {
  const [workflow] = useState(createOrderWorkflow);
  const state = useSyncExternalStore(workflow.subscribe, workflow.snapshot);
  const root = useRef<HTMLElement>(null);
  const prefix = useId();
  const id = (name: string) => `${prefix}-${name}`;
  useLayoutEffect(() => focusWorkflow(root.current, state.focus), [state]);

  const errors = state.phase === 'editing' ? state.errors : {};
  const pending = state.phase === 'pending';
  const failed = state.phase === 'failed';
  return <main className="order-workflow" lang="fa" dir="rtl" ref={root}>
    <h1>{copy.title}</h1>
    <p>{copy.intro}</p>
    {state.phase === 'success' ? <section>
      <h2 tabIndex={-1} data-order-focus="success">{copy.success}</h2>
      <p>{copy.successDetail}</p>
      <Button size="lg" onClick={workflow.viewResult}>{copy.view}</Button>
    </section> : state.phase === 'result' ? <section>
      <h2 tabIndex={-1} data-order-focus="result">{copy.result}</h2>
      <dl>{receiptDetails(state.receipt).map(({label, value}) =>
        <div key={label}><dt>{label}</dt><dd><bdi>{value}</bdi></dd></div>)}</dl>
      <Button size="lg" variant="secondary" onClick={workflow.startAnother}>{copy.another}</Button>
    </section> : <>
      <form noValidate aria-busy={pending || undefined} onSubmit={event => {
        event.preventDefault();
        void workflow.submit();
      }}>
        <h2>{productName}</h2>
        <BaftErrorSummary errors={errorItems(errors, id)} />
        {fields.map(field => <FormField key={field.name} id={id(field.name)} label={field.label}
          hint={field.hint} error={errors[field.name]} required>
          {attrs => <Input {...attrs} name={field.name} dir={field.dir} inputMode={field.inputMode}
            maxLength={field.maxLength} controlSize="lg" value={state.draft[field.name]} readOnly={pending || failed}
            data-order-focus={field.name} onChange={event => workflow.edit(field.name, event.currentTarget.value)} />}
        </FormField>)}
        {failed && <div>
          <h3 tabIndex={-1} data-order-focus="failure">{copy.failure}</h3>
          <p>{copy.failureDetail}</p>
        </div>}
        <Button type="submit" size="lg" loading={pending}>{failed ? copy.retry : copy.title}</Button>
      </form>
      <p role="status" tabIndex={-1} data-order-focus="pending">{pending ? copy.pending : ''}</p>
    </>}
  </main>;
}
