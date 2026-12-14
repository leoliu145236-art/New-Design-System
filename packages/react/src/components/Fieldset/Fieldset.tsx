import type {
  FieldsetHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  Ref,
} from "react";
import { cn } from "../../utils/cn";
import "./Fieldset.css";

export interface FieldsetProps
  extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  /** Alias for native HTML `disabled`, disabling all nested controls. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLFieldSetElement>;
}

export interface FieldsetLegendProps
  extends HTMLAttributes<HTMLLegendElement> {
  children?: ReactNode;
  ref?: Ref<HTMLLegendElement>;
}

export interface FieldsetGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface FieldsetActionsProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function FieldsetLegend({
  className,
  children,
  ref,
  ...rest
}: FieldsetLegendProps) {
  return (
    <legend
      ref={ref}
      data-slot="fieldset-legend"
      className={cn("nd-fieldset__legend", className)}
      {...rest}
    >
      {children}
    </legend>
  );
}

FieldsetLegend.displayName = "NextDesign.Fieldset.Legend";

function FieldsetGroup({
  className,
  children,
  ref,
  ...rest
}: FieldsetGroupProps) {
  return (
    <div
      ref={ref}
      data-slot="fieldset-field-group"
      className={cn("nd-fieldset__field-group", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

FieldsetGroup.displayName = "NextDesign.Fieldset.Group";

function FieldsetActions({
  className,
  children,
  ref,
  ...rest
}: FieldsetActionsProps) {
  return (
    <div
      ref={ref}
      data-slot="fieldset-actions"
      className={cn("nd-fieldset__actions", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

FieldsetActions.displayName = "NextDesign.Fieldset.Actions";

function FieldsetRoot({
  disabled,
  isDisabled,
  className,
  children,
  ref,
  ...rest
}: FieldsetProps) {
  const resolvedDisabled = Boolean(disabled ?? isDisabled ?? false);

  return (
    <fieldset
      ref={ref}
      disabled={resolvedDisabled}
      data-slot="fieldset"
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-fieldset",
        resolvedDisabled && "nd-fieldset--disabled",
        className,
      )}
      {...rest}
    >
      {children}
    </fieldset>
  );
}

FieldsetRoot.displayName = "NextDesign.Fieldset";

/**
 * Accessible compound Fieldset component following HeroUI v3 anatomy
 * (Fieldset.Legend, Fieldset.Group, Fieldset.Actions).
 */
export const Fieldset = Object.assign(FieldsetRoot, {
  Legend: FieldsetLegend,
  Group: FieldsetGroup,
  Actions: FieldsetActions,
});

export { FieldsetActions, FieldsetGroup, FieldsetLegend };
