import { createContext, useContext } from "react";

export type AvatarSize = "sm" | "md" | "lg";
export type AvatarColor = "default" | "accent" | "success" | "warning" | "danger";
export type AvatarVariant = "default" | "soft";
export type AvatarImageStatus = "idle" | "loading" | "loaded" | "error";

export interface AvatarContextValue {
  size: AvatarSize;
  color: AvatarColor;
  variant: AvatarVariant;
  imageStatus: AvatarImageStatus;
  setImageStatus: (status: AvatarImageStatus) => void;
}

export const AvatarContext = createContext<AvatarContextValue | null>(null);

export function useAvatarContext(): AvatarContextValue {
  return (
    useContext(AvatarContext) ?? {
      size: "md",
      color: "default",
      variant: "default",
      imageStatus: "idle",
      setImageStatus: () => {},
    }
  );
}

export interface AvatarGroupContextValue {
  size?: AvatarSize;
  color?: AvatarColor;
  variant?: AvatarVariant;
}

export const AvatarGroupContext = createContext<AvatarGroupContextValue | null>(null);

export function useAvatarGroupContext(): AvatarGroupContextValue | null {
  return useContext(AvatarGroupContext);
}
