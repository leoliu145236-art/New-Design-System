import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";
import {
  dismissToast,
  pauseToastTimer,
  resumeToastTimer,
  subscribeToasts,
  type ToastItem,
  type ToastPlacement,
  type ToastVariant,
} from "./toastStore";
import "./Toast.css";

export {
  toast,
  type ToastAction,
  type ToastItem,
  type ToastOptions,
  type ToastPlacement,
  type ToastPromiseMessages,
  type ToastVariant,
} from "./toastStore";

export interface ToastProviderProps {
  /** Viewport position where toasts appear. Defaults to `"bottom-end"`. */
  placement?: ToastPlacement;
  /** Maximum number of visible toasts at once. Defaults to `5`. */
  maxVisibleToasts?: number;
}

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  /** Semantic color tone. Defaults to `"default"`. */
  variant?: ToastVariant;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ToastIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Semantic tone dictating tint & default icon. Defaults to `"default"`. */
  variant?: ToastVariant;
  /** Shows a spinning loader icon instead of the static status icon. */
  isLoading?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface ToastContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ToastTitleProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

export interface ToastDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

export interface ToastActionButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface ToastCloseButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function ToastStatusIconSvg({ variant }: { variant: ToastVariant }) {
  if (variant === "success") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M13 4.5L6.5 11L3.5 8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === "warning" || variant === "danger") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 5.25V8.5M8 11H8.01M6.94 2.58L1.94 11.23C1.47 12.05 2.06 13.06 3 13.06H13C13.94 13.06 14.53 12.05 14.06 11.23L9.06 2.58C8.59 1.76 7.41 1.76 6.94 2.58Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 7.25V10.5M8 5.25H8.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ToastIndicator({
  variant = "default",
  isLoading = false,
  className,
  children,
  ref,
  ...rest
}: ToastIndicatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="toast-indicator"
      data-variant={variant}
      className={cn(
        "nd-toast__indicator",
        `nd-toast__indicator--${variant}`,
        className,
      )}
      {...rest}
    >
      {isLoading ? (
        <span className="nd-toast__spinner" />
      ) : (
        (children ?? <ToastStatusIconSvg variant={variant} />)
      )}
    </span>
  );
}

ToastIndicator.displayName = "NextDesign.Toast.Indicator";

function ToastContent({ className, children, ref, ...rest }: ToastContentProps) {
  return (
    <div
      ref={ref}
      data-slot="toast-content"
      className={cn("nd-toast__content", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ToastContent.displayName = "NextDesign.Toast.Content";

function ToastTitle({ className, children, ref, ...rest }: ToastTitleProps) {
  return (
    <p
      ref={ref}
      data-slot="toast-title"
      className={cn("nd-toast__title", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

ToastTitle.displayName = "NextDesign.Toast.Title";

function ToastDescription({
  className,
  children,
  ref,
  ...rest
}: ToastDescriptionProps) {
  return (
    <p
      ref={ref}
      data-slot="toast-description"
      className={cn("nd-toast__description", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

ToastDescription.displayName = "NextDesign.Toast.Description";

function ToastActionButton({
  className,
  children,
  ref,
  ...rest
}: ToastActionButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      data-slot="toast-action"
      className={cn("nd-toast__action", className)}
      {...rest}
    >
      {children}
    </button>
  );
}

ToastActionButton.displayName = "NextDesign.Toast.ActionButton";

function ToastCloseButton({
  className,
  children,
  "aria-label": ariaLabel = "关闭提示",
  ref,
  ...rest
}: ToastCloseButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="toast-close"
      className={cn("nd-toast__close", className)}
      {...rest}
    >
      {children ?? <CloseIconSvg />}
    </button>
  );
}

ToastCloseButton.displayName = "NextDesign.Toast.CloseButton";

function ToastRoot({
  variant = "default",
  className,
  children,
  ref,
  ...rest
}: ToastProps) {
  return (
    <div
      ref={ref}
      role={variant === "danger" ? "alert" : "status"}
      data-slot="toast"
      data-variant={variant}
      className={cn("nd-toast", `nd-toast--${variant}`, className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ToastRoot.displayName = "NextDesign.Toast";

function ToastProvider({
  placement = "bottom-end",
  maxVisibleToasts = 5,
}: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const heightMapRef = useRef<Record<string, number>>({});

  useEffect(() => subscribeToasts(setItems), []);

  const measureItem = useCallback((id: string, node: HTMLDivElement | null) => {
    if (!node) return;
    const nextHeight = Math.round(node.getBoundingClientRect().height);
    if (nextHeight > 0 && heightMapRef.current[id] !== nextHeight) {
      heightMapRef.current[id] = nextHeight;
      setHeights({ ...heightMapRef.current });
    }
  }, []);

  if (items.length === 0) return null;

  const visible = items.slice(-maxVisibleToasts);
  const ordered = [...visible].reverse(); // index 0 is the newest toast
  const isTop = placement.startsWith("top");
  const dir = isTop ? 1 : -1;
  const gap = 10;
  const peek = 12;

  const handleRegionEnter = () => {
    setIsExpanded(true);
    ordered.forEach((item) => pauseToastTimer(item.id));
  };

  const handleRegionLeave = () => {
    setIsExpanded(false);
    ordered.forEach((item) => resumeToastTimer(item.id));
  };

  // Calculate expanded offsets and total region height for stable hover hit-testing
  const expandedOffsets: number[] = [];
  let runningY = 0;
  for (let i = 0; i < ordered.length; i += 1) {
    expandedOffsets.push(runningY);
    runningY += (heights[ordered[i].id] ?? 68) + gap;
  }

  const frontHeight = heights[ordered[0].id] ?? 68;
  const stackedVisibleCount = Math.min(ordered.length, 3);
  const regionHeight = isExpanded
    ? Math.max(frontHeight, runningY - gap)
    : frontHeight + (stackedVisibleCount - 1) * peek;

  const region = (
    <div
      aria-live="polite"
      aria-label="通知消息"
      data-slot="toast-region"
      data-placement={placement}
      data-expanded={isExpanded ? "true" : undefined}
      className={cn("nd-toast-region", `nd-toast-region--${placement}`)}
      style={{ height: regionHeight + 32 }}
      onMouseEnter={handleRegionEnter}
      onMouseLeave={handleRegionLeave}
    >
      {ordered.map((item, idx) => {
        const offsetY = isExpanded ? expandedOffsets[idx] : Math.min(idx, 3) * peek;
        const scale = isExpanded ? 1 : Math.max(0.85, 1 - idx * 0.05);
        const opacity = isExpanded
          ? 1
          : idx >= 3
            ? 0
            : Math.max(0.68, 1 - idx * 0.12);

        const itemStyle: CSSProperties = {
          position: "absolute",
          left: 16,
          right: 16,
          width: "auto",
          ...(isTop ? { top: 16 } : { bottom: 16 }),
          zIndex: ordered.length - idx,
          transform: `translateY(${dir * offsetY}px) scale(${scale})`,
          transformOrigin: isTop ? "top center" : "bottom center",
          opacity,
          pointerEvents: !isExpanded && idx >= 3 ? "none" : "auto",
        };

        return (
          <ToastRoot
            key={item.id}
            ref={(node) => measureItem(item.id, node)}
            variant={item.variant}
            className="nd-toast--stacked"
            style={itemStyle}
          >
            <ToastIndicator variant={item.variant} isLoading={item.isLoading} />
            <ToastContent>
              <ToastTitle>{item.title}</ToastTitle>
              {item.description && (
                <ToastDescription>{item.description}</ToastDescription>
              )}
            </ToastContent>
            {item.action && (
              <ToastActionButton
                onClick={() => {
                  item.action?.onClick();
                  dismissToast(item.id);
                }}
              >
                {item.action.label}
              </ToastActionButton>
            )}
            {item.isClosable && (
              <ToastCloseButton onClick={() => dismissToast(item.id)} />
            )}
          </ToastRoot>
        );
      })}
    </div>
  );

  if (typeof document === "undefined") return region;
  return createPortal(region, document.body);
}

ToastProvider.displayName = "NextDesign.Toast.Provider";

/**
 * Compound Toast component following HeroUI v3 anatomy
 * (Toast, Toast.Provider, Toast.Indicator, Toast.Content, Toast.Title,
 * Toast.Description, Toast.ActionButton, Toast.CloseButton) paired with
 * the global `toast()` trigger API.
 */
export const Toast = Object.assign(ToastRoot, {
  Provider: ToastProvider,
  Indicator: ToastIndicator,
  Content: ToastContent,
  Title: ToastTitle,
  Description: ToastDescription,
  ActionButton: ToastActionButton,
  CloseButton: ToastCloseButton,
});

export {
  ToastActionButton,
  ToastCloseButton,
  ToastContent,
  ToastDescription,
  ToastIndicator,
  ToastProvider,
  ToastTitle,
};
