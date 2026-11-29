import * as React from "react";
type Native<T extends keyof React.JSX.IntrinsicElements> =
  React.ComponentPropsWithRef<T>;
type Size = "sm" | "md" | "lg";
const cx = (...names: (string | undefined | false)[]) =>
  names.filter(Boolean).join(" ");
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: Native<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}) {
  return (
    <button
      {...props}
      type={type}
      className={cx("bf-button", fullWidth && "full-width", className)}
      data-variant={variant}
      data-size={size}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span aria-hidden="true" className="bf-spinner" />}
      {children}
    </button>
  );
}
type Control = { controlSize?: Size; invalid?: boolean };
export function Input({
  controlSize = "md",
  invalid,
  className,
  ...p
}: Native<"input"> & Control) {
  return (
    <input
      {...p}
      className={cx("bf-input", className)}
      data-size={controlSize}
      aria-invalid={invalid ?? p["aria-invalid"]}
    />
  );
}
export function Textarea({
  controlSize = "md",
  invalid,
  className,
  ...p
}: Native<"textarea"> & Control) {
  return (
    <textarea
      {...p}
      className={cx("bf-input", className)}
      data-size={controlSize}
      aria-invalid={invalid ?? p["aria-invalid"]}
    />
  );
}
export function Select({
  controlSize = "md",
  invalid,
  className,
  ...p
}: Native<"select"> & Control) {
  return (
    <select
      {...p}
      className={cx("bf-input", className)}
      data-size={controlSize}
      aria-invalid={invalid ?? p["aria-invalid"]}
    />
  );
}
export function Choice({
  type = "checkbox",
  className,
  ...p
}: Omit<Native<"input">, "type"> & { type?: "checkbox" | "radio" }) {
  return <input {...p} type={type} className={cx("bf-choice", className)} />;
}
export function FormField({
  label,
  labelAction,
  id,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  labelAction?: React.ReactNode;
  id?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (attrs: {
    id: string;
    required?: boolean;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean;
  }) => React.ReactNode;
}) {
  const generated = React.useId();
  const key = id ?? generated;
  return (
    <div className="bf-field">
      <div className="bf-field-heading"><label htmlFor={key}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>{labelAction}</div>
      {children({
        id: key,
        required,
        "aria-describedby":
          [hint && `${key}-hint`, error && `${key}-error`]
            .filter(Boolean)
            .join(" ") || undefined,
        "aria-invalid": error ? true : undefined,
      })}
      {hint && <p id={`${key}-hint`}>{hint}</p>}
      {error && (
        <p id={`${key}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
export function StatusBadge({
  label,
  tone = "neutral",
  icon,
}: {
  label: string;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
  icon?: React.ReactNode;
}) {
  return (
    <span className="bf-badge" data-tone={tone}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {label}
    </span>
  );
}
export type State = "ready" | "loading" | "empty" | "error";
type StateProps = {
  state?: State;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  stateTitle?: string;
};
const labels = {
  loading: "در حال دریافت اطلاعات",
  empty: "هنوز اطلاعاتی وجود ندارد",
  error: "دریافت اطلاعات ناموفق بود",
};
export function DataState({
  state = "ready",
  stateTitle,
  description,
  onRetry,
  retryLabel = "تلاش مجدد",
}: StateProps) {
  if (state === "ready") return null;
  return (
    <div className="bf-state" aria-busy={state === "loading"}>
      <strong role="status">{stateTitle || labels[state]}</strong>
      {description && <p className="bf-support">{description}</p>}
      {state === "error" && onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
type ShellProps = StateProps & {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
};
export function WidgetShell({
  title,
  subtitle,
  children,
  actions,
  footer,
  state = "ready",
  ...status
}: ShellProps) {
  return (
    <section className="bf-widget" aria-label={title}>
      <header>
        <h3>{title}</h3>
        {subtitle && <p className="bf-support">{subtitle}</p>}
        {actions}
      </header>
      <div className="bf-body">
        {state === "ready" ? children : <DataState state={state} {...status} />}
      </div>
      {state === "ready" && footer && <footer>{footer}</footer>}
    </section>
  );
}
export function StatCard({
  value,
  unit,
  children,
  ...shell
}: ShellProps & { value: string | number | null; unit?: string }) {
  return (
    <WidgetShell {...shell}>
      <div>
        <strong className="bf-value">{value ?? "—"}</strong> {unit}
      </div>
      {children}
    </WidgetShell>
  );
}
export function ActionCard({
  title,
  description,
  href,
  onActivate,
  disabled,
}: {
  title: string;
  description?: string;
  href?: string;
  onActivate?: () => void;
  disabled?: boolean;
}) {
  const content = (
    <>
      <strong>{title}</strong>
      {description && <span className="bf-support">{description}</span>}
    </>
  );
  return href && !disabled ? (
    <a className="bf-action" href={href}>
      {content}
    </a>
  ) : (
    <button
      className="bf-action"
      type="button"
      disabled={disabled}
      onClick={onActivate}
    >
      {content}
    </button>
  );
}
export { WorkspaceMenu } from "./workspace-menu";
export * from "./data-grid";
export * from './navigation';
export * from './patterns';
export * from './crud';
export * from '../grid';
export * from './utilities';
export * from './presentation';
export * from './calendar';
export * from './editor';
export * from './fields';
export * from './shell';
export * from './feedback';
export * from './error-summary';
export * from './record-views';
export * from './accordion';
export * from './skeleton';
export * from './indicators';
