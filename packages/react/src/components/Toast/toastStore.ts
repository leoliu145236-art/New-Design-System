import type { ReactNode } from "react";

export type ToastVariant = "default" | "accent" | "success" | "warning" | "danger";

export type ToastPlacement =
  | "top-start"
  | "top"
  | "top-end"
  | "bottom-start"
  | "bottom"
  | "bottom-end";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  /** Secondary descriptive text below the title. */
  description?: ReactNode;
  /** Semantic color variant. Defaults to `"default"`. */
  variant?: ToastVariant;
  /** Auto-dismiss timeout in milliseconds. Set `0` to disable auto-dismiss. Defaults to `4000`. */
  timeout?: number;
  /** Whether to show a close button. Defaults to `true`. */
  isClosable?: boolean;
  /** Optional embedded action button. */
  action?: ToastAction;
  /** Optional loading spinner indicator. */
  isLoading?: boolean;
}

export interface ToastItem extends Required<Pick<ToastOptions, "variant" | "timeout" | "isClosable">> {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ToastAction;
  isLoading?: boolean;
}

type Listener = (items: ToastItem[]) => void;

let counter = 0;
let toasts: ToastItem[] = [];
const listeners = new Set<Listener>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
  const snapshot = [...toasts];
  listeners.forEach((listener) => listener(snapshot));
}

function clearTimer(id: string) {
  const timer = timers.get(id);
  if (timer !== undefined) {
    clearTimeout(timer);
    timers.delete(id);
  }
}

function scheduleDismiss(id: string, timeout: number) {
  clearTimer(id);
  if (timeout <= 0) return;
  const timer = setTimeout(() => {
    dismissToast(id);
  }, timeout);
  timers.set(id, timer);
}

export function subscribeToasts(listener: Listener): () => void {
  listeners.add(listener);
  listener([...toasts]);
  return () => {
    listeners.delete(listener);
  };
}

export function pauseToastTimer(id: string) {
  clearTimer(id);
}

export function resumeToastTimer(id: string) {
  const item = toasts.find((t) => t.id === id);
  if (item && item.timeout > 0) {
    scheduleDismiss(id, item.timeout);
  }
}

export function dismissToast(id?: string) {
  if (!id) {
    timers.forEach((timer) => clearTimeout(timer));
    timers.clear();
    toasts = [];
    emit();
    return;
  }
  clearTimer(id);
  toasts = toasts.filter((item) => item.id !== id);
  emit();
}

function addToast(title: ReactNode, options: ToastOptions = {}): string {
  counter += 1;
  const id = `nd-toast-${counter}`;
  const item: ToastItem = {
    id,
    title,
    description: options.description,
    variant: options.variant ?? "default",
    timeout: options.timeout ?? 4000,
    isClosable: options.isClosable ?? true,
    action: options.action,
    isLoading: options.isLoading,
  };
  toasts = [...toasts, item];
  emit();
  scheduleDismiss(id, item.timeout);
  return id;
}

function updateToast(id: string, title: ReactNode, options: ToastOptions = {}) {
  let found = false;
  toasts = toasts.map((item) => {
    if (item.id !== id) return item;
    found = true;
    return {
      ...item,
      title,
      description: options.description,
      variant: options.variant ?? item.variant,
      timeout: options.timeout ?? 4000,
      isClosable: options.isClosable ?? true,
      action: options.action,
      isLoading: options.isLoading ?? false,
    };
  });
  if (found) {
    emit();
    const updated = toasts.find((t) => t.id === id);
    if (updated) {
      scheduleDismiss(id, updated.timeout);
    }
  }
}

export interface ToastPromiseMessages<T> {
  loading: ReactNode;
  success: ReactNode | ((data: T) => ReactNode);
  error: ReactNode | ((err: unknown) => ReactNode);
}

function toastPromise<T>(
  promise: Promise<T>,
  messages: ToastPromiseMessages<T>,
): Promise<T> {
  const id = addToast(messages.loading, {
    variant: "accent",
    timeout: 0,
    isClosable: false,
    isLoading: true,
  });

  promise
    .then((data) => {
      const msg =
        typeof messages.success === "function" ? messages.success(data) : messages.success;
      updateToast(id, msg, {
        variant: "success",
        timeout: 4000,
        isClosable: true,
        isLoading: false,
      });
    })
    .catch((err) => {
      const msg =
        typeof messages.error === "function" ? messages.error(err) : messages.error;
      updateToast(id, msg, {
        variant: "danger",
        timeout: 5000,
        isClosable: true,
        isLoading: false,
      });
    });

  return promise;
}

export const toast = Object.assign(
  (title: ReactNode, options?: ToastOptions) => addToast(title, options),
  {
    accent: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
      addToast(title, { ...options, variant: "accent" }),
    success: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
      addToast(title, { ...options, variant: "success" }),
    warning: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
      addToast(title, { ...options, variant: "warning" }),
    danger: (title: ReactNode, options?: Omit<ToastOptions, "variant">) =>
      addToast(title, { ...options, variant: "danger" }),
    promise: toastPromise,
    dismiss: dismissToast,
  },
);
