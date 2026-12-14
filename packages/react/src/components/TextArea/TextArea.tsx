import {
  useCallback,
  useLayoutEffect,
  useRef,
  type ChangeEvent,
  type Ref,
  type TextareaHTMLAttributes,
} from "react";
import { useTextFieldContext } from "../Input/TextFieldContext";
import { cn } from "../../utils/cn";
import "./TextArea.css";

export type TextAreaVariant = "primary";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visual variant of the textarea. */
  variant?: TextAreaVariant;
  /** Whether the textarea fills the full width of its container. */
  fullWidth?: boolean;
  /** Number of visible text lines (minimum initial height). */
  rows?: number;
  /** Automatically expands height to fit text content. Defaults to `true`. */
  autoResize?: boolean;
  /** Optional maximum number of rows before internal scrolling activates (requires `autoResize`). */
  maxRows?: number;
  ref?: Ref<HTMLTextAreaElement>;
}

/**
 * Primitive multi-line text area following HeroUI v3 API and Next Design System tokens.
 * Composes seamlessly inside TextField with Label, Description, and FieldError.
 */
export function TextArea({
  variant = "primary",
  fullWidth,
  rows = 3,
  autoResize = true,
  maxRows,
  id,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
  readOnly,
  required,
  "aria-invalid": ariaInvalid,
  className,
  ref,
  ...rest
}: TextAreaProps) {
  const field = useTextFieldContext();
  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  const resolvedId = id ?? field?.inputId;
  const resolvedName = name ?? field?.name;
  const resolvedFullWidth = Boolean(fullWidth ?? field?.fullWidth ?? false);
  const resolvedDisabled = Boolean(disabled ?? field?.isDisabled ?? false);
  const resolvedReadOnly = Boolean(readOnly ?? field?.isReadOnly ?? false);
  const resolvedRequired = Boolean(required ?? field?.isRequired ?? false);
  const resolvedInvalid = Boolean(
    ariaInvalid === true || ariaInvalid === "true" || field?.isInvalid,
  );
  const resolvedValue = value !== undefined ? value : field?.value;
  const resolvedDefaultValue =
    resolvedValue === undefined ? (defaultValue ?? field?.defaultValue) : undefined;

  const syncHeight = useCallback(
    (el: HTMLTextAreaElement | null) => {
      if (!el) return;
      if (!autoResize) {
        el.style.height = "";
        el.style.overflowY = "";
        return;
      }

      el.style.height = "auto";
      const computed = window.getComputedStyle(el);
      const borderY =
        (parseFloat(computed.borderTopWidth) || 0) +
        (parseFloat(computed.borderBottomWidth) || 0);
      const naturalHeight = el.scrollHeight + borderY;

      if (typeof maxRows === "number" && maxRows > 0) {
        const lineHeight = parseFloat(computed.lineHeight) || 22;
        const paddingY =
          (parseFloat(computed.paddingTop) || 0) +
          (parseFloat(computed.paddingBottom) || 0);
        const maxHeight = lineHeight * maxRows + paddingY + borderY;
        if (naturalHeight > maxHeight) {
          el.style.height = `${maxHeight}px`;
          el.style.overflowY = "auto";
          return;
        }
      }

      el.style.height = `${naturalHeight}px`;
      el.style.overflowY = "hidden";
    },
    [autoResize, maxRows],
  );

  useLayoutEffect(() => {
    syncHeight(innerRef.current);
  }, [resolvedValue, rows, syncHeight]);

  const assignRef = (node: HTMLTextAreaElement | null) => {
    innerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLTextAreaElement | null }).current = node;
    }
  };

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    syncHeight(event.target);
    onChange?.(event);
    field?.onChange?.(event.target.value);
  };

  return (
    <textarea
      ref={assignRef}
      id={resolvedId}
      name={resolvedName}
      rows={rows}
      value={resolvedValue}
      defaultValue={resolvedDefaultValue}
      disabled={resolvedDisabled}
      readOnly={resolvedReadOnly}
      required={resolvedRequired}
      aria-invalid={resolvedInvalid || undefined}
      aria-disabled={resolvedDisabled || undefined}
      aria-readonly={resolvedReadOnly || undefined}
      aria-required={resolvedRequired || undefined}
      data-slot="textarea"
      data-variant={variant}
      data-full-width={resolvedFullWidth ? "true" : undefined}
      data-auto-resize={autoResize ? "true" : undefined}
      data-invalid={resolvedInvalid ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      data-readonly={resolvedReadOnly ? "true" : undefined}
      className={cn(
        "nd-textarea",
        `nd-textarea--${variant}`,
        resolvedFullWidth && "nd-textarea--full-width",
        autoResize && "nd-textarea--auto-resize",
        resolvedInvalid && "nd-textarea--invalid",
        className,
      )}
      onChange={handleChange}
      {...rest}
    />
  );
}

TextArea.displayName = "NextDesign.TextArea";
