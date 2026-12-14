import {
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  AvatarContext,
  useAvatarContext,
  useAvatarGroupContext,
  type AvatarColor,
  type AvatarImageStatus,
  type AvatarSize,
  type AvatarVariant,
} from "./AvatarContext";
import "./Avatar.css";

export type {
  AvatarColor,
  AvatarImageStatus,
  AvatarSize,
  AvatarVariant,
} from "./AvatarContext";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Size scale: `"sm"`, `"md"` (default), or `"lg"`. Inherits from `AvatarGroup` when omitted. */
  size?: AvatarSize;
  /** Semantic color theme for fallback/background. Inherits from `AvatarGroup` when omitted. */
  color?: AvatarColor;
  /** Visual style: `"default"` (solid) or `"soft"`. Inherits from `AvatarGroup` when omitted. */
  variant?: AvatarVariant;
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface AvatarImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  ref?: Ref<HTMLImageElement>;
}

export interface AvatarFallbackProps extends HTMLAttributes<HTMLSpanElement> {
  /** Delay in milliseconds before showing fallback to prevent flashes on fast image loads. */
  delayMs?: number;
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function DefaultAvatarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="nd-avatar__default-icon"
    >
      <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5.5 19.25c.75-3.1 3.3-5 6.5-5s5.75 1.9 6.5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AvatarImage({
  src,
  alt = "",
  className,
  onLoad,
  onError,
  ref,
  ...rest
}: AvatarImageProps) {
  const { imageStatus, setImageStatus } = useAvatarContext();

  useEffect(() => {
    if (!src) {
      setImageStatus("error");
      return;
    }
    setImageStatus("loading");
  }, [src, setImageStatus]);

  if (!src || imageStatus === "error") {
    return null;
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      data-slot="avatar-image"
      className={cn(
        "nd-avatar__image",
        imageStatus === "loaded" && "nd-avatar__image--loaded",
        className,
      )}
      onLoad={(e) => {
        setImageStatus("loaded");
        onLoad?.(e);
      }}
      onError={(e) => {
        setImageStatus("error");
        onError?.(e);
      }}
      {...rest}
    />
  );
}

AvatarImage.displayName = "NextDesign.Avatar.Image";

function AvatarFallback({
  delayMs = 0,
  className,
  children,
  ref,
  ...rest
}: AvatarFallbackProps) {
  const { imageStatus } = useAvatarContext();
  const [canRender, setCanRender] = useState(delayMs <= 0);

  useEffect(() => {
    if (delayMs <= 0) {
      setCanRender(true);
      return;
    }
    setCanRender(false);
    const timer = window.setTimeout(() => setCanRender(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  if (imageStatus === "loaded" || !canRender) {
    return null;
  }

  return (
    <span
      ref={ref}
      data-slot="avatar-fallback"
      className={cn("nd-avatar__fallback", className)}
      {...rest}
    >
      {children ?? <DefaultAvatarIcon />}
    </span>
  );
}

AvatarFallback.displayName = "NextDesign.Avatar.Fallback";

function AvatarRoot({
  size: sizeProp,
  color: colorProp,
  variant: variantProp,
  className,
  children,
  ref,
  ...rest
}: AvatarProps) {
  const groupCtx = useAvatarGroupContext();
  const size = sizeProp ?? groupCtx?.size ?? "md";
  const color = colorProp ?? groupCtx?.color ?? "default";
  const variant = variantProp ?? groupCtx?.variant ?? "default";

  const [imageStatus, setImageStatus] = useState<AvatarImageStatus>("idle");

  const contextValue = useMemo(
    () => ({
      size,
      color,
      variant,
      imageStatus,
      setImageStatus,
    }),
    [size, color, variant, imageStatus],
  );

  return (
    <AvatarContext.Provider value={contextValue}>
      <span
        ref={ref}
        data-slot="avatar"
        data-size={size}
        data-color={color}
        data-variant={variant}
        className={cn(
          "nd-avatar",
          `nd-avatar--${size}`,
          `nd-avatar--${variant}`,
          `nd-avatar--${color}`,
          className,
        )}
        {...rest}
      >
        {children}
      </span>
    </AvatarContext.Provider>
  );
}

AvatarRoot.displayName = "NextDesign.Avatar";

export const Avatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});

export { AvatarImage, AvatarFallback };
