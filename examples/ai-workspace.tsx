import {useState} from 'react';
import {useChat} from '@ai-sdk/react';
import {DefaultChatTransport, lastAssistantMessageIsCompleteWithToolCalls} from 'ai';
import {createBaftAgent} from '../ai/agent';
import {baftActSchema, baftQuerySchema} from '../ai/schema';
import {BaftAgentButton, BaftAgentInput, BaftAgentSelect, BaftAgentSwitch} from '../react/ai';
import {Button, Input} from '../react/primitives';
import './ai-workspace.css';

// The bridge must exist before SDK controls render.
const permittedLabels = new Set(['Project name', 'Visibility', 'Weekly digest', 'Save changes', 'ذخیره تغییرات']);
const agent = createBaftAgent(step => !!step.label && permittedLabels.has(step.label) &&
  (!step.confirm || window.confirm(step.confirm)));
const visibilityItems = [
  {value: 'team', label: 'Team'},
  {value: 'private', label: 'Private'},
  {value: 'public', label: 'Public'},
];

export default function AiWorkspace({english}: {english: boolean}) {
  const t = (en: string, fa: string) => english ? en : fa;
  const [name, setName] = useState('Apollo');
  const [visibility, setVisibility] = useState('team');
  const [digest, setDigest] = useState(false);
  const [saved, setSaved] = useState('');
  const [result, setResult] = useState('');
  const [prompt, setPrompt] = useState('');
  const {messages, sendMessage, addToolOutput, status, error, stop} = useChat({
    transport: new DefaultChatTransport({api: '/api/baft-ai'}),
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    onToolCall({toolCall}) {
      if (toolCall.dynamic) return;
      const {toolName, toolCallId, input} = toolCall;
      const run = async () => {
        try {
          if (toolName === 'snapshot') return agent.snapshot();
          if (toolName === 'query') return await agent.query(baftQuerySchema.parse(input));
          if (toolName === 'act') return await agent.act(baftActSchema.parse(input));
          return {error: 'Unknown tool'};
        } catch { return {error: 'Invalid or failed action'}; }
      };
      void run().then(output => {
        if (toolName === 'snapshot' || toolName === 'query' || toolName === 'act') {
          void addToolOutput({tool: toolName, toolCallId, output});
        }
      });
    },
  });
  const busy = status === 'submitted' || status === 'streaming';
  async function tryAgent() {
    const outcome = await agent.act({steps: [
      {ref: 'Project name', action: 'setValue', args: ['Atlas']},
      {ref: 'Visibility', action: 'setValue', args: ['Private']},
      {ref: 'Weekly digest', action: 'setChecked', args: [true]},
    ]});
    setResult(outcome.ok ? t('Controls updated. Save when ready.', 'کنترل‌ها تغییر کردند. در صورت تمایل ذخیره کنید.') : JSON.stringify(outcome.error));
  }
  return <div className="bf-ai-workspace">
    <p>{t('Edit the settings directly or ask an agent to operate the same controls.', 'تنظیمات را مستقیم تغییر دهید یا از عامل بخواهید همان کنترل‌ها را تغییر دهد.')}</p>
    <section className="bf-ai-panel" aria-label="Project settings">
      <h2>{t('Project settings', 'تنظیمات پروژه')}</h2>
      <label>{t('Project name', 'نام پروژه')}<BaftAgentInput aria-label="Project name" value={name} onValueChange={setName} /></label>
      <label>{t('Visibility', 'دسترسی')}</label>
      <BaftAgentSelect label="Visibility" items={visibilityItems} value={visibility} onValueChange={v => v && setVisibility(v)} />
      <label className="bf-ai-switch"><BaftAgentSwitch aria-label="Weekly digest" checked={digest} onCheckedChange={setDigest} />
        {t('Weekly digest', 'گزارش هفتگی')}</label>
      <BaftAgentButton type="button" data-agent-confirm={t('Save project settings?', 'تنظیمات پروژه ذخیره شوند؟')}
        onClick={() => setSaved(JSON.stringify({name, visibility, digest}))}>{t('Save changes', 'ذخیره تغییرات')}</BaftAgentButton>
      <p role="status">{saved && t('Settings saved for this session.', 'تنظیمات در این نشست ذخیره شد.')}</p>
    </section>
    <section className="bf-ai-panel" data-agent-hidden>
      <h2>{t('Agent console', 'کنسول عامل')}</h2>
      <Button variant="secondary" onClick={() => void tryAgent()}>{t('Try a scripted action', 'اجرای نمونهٔ عامل')}</Button>
      <p role="status">{result}</p>
      <div role="log" aria-live="polite">
        {messages.map(message => <div key={message.id}><strong>{message.role === 'user' ? t('You', 'شما') : t('Assistant', 'دستیار')}</strong>
          {message.parts.map((part, index) => part.type === 'text' ? <p key={index}>{part.text}</p>
            : part.type.startsWith('tool-') ? <p key={index}>{part.type}</p> : null)}
        </div>)}
      </div>
      <form onSubmit={event => {
        event.preventDefault();
        if (!prompt.trim() || busy) return;
        void sendMessage({text: prompt.trim()});
        setPrompt('');
      }}>
        <label>{t('Ask the agent', 'درخواست از عامل')}<Input value={prompt} onChange={event => setPrompt(event.target.value)} /></label>
        <Button type="submit" disabled={busy || !prompt.trim()}>{t('Send', 'ارسال')}</Button>
        {busy && <Button variant="secondary" onClick={stop}>{t('Stop', 'توقف')}</Button>}
      </form>
      {error && <p role="alert">{t('Chat unavailable. Check the server API key and connection.', 'گفت‌وگو در دسترس نیست. کلید سرور و اتصال را بررسی کنید.')}</p>}
      <p>{t('Live chat requires AI_GATEWAY_API_KEY on the development server.', 'گفت‌وگوی زنده به AI_GATEWAY_API_KEY در سرور توسعه نیاز دارد.')}</p>
    </section>
  </div>;
}
