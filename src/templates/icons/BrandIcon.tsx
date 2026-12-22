import React from "react";
import * as simpleIcons from "simple-icons";
import type { SimpleIcon } from "simple-icons";

const ALIASES: Record<string, string> = {
  aws: "amazonwebservices",
  gcp: "googlecloud",
  k8s: "kubernetes",
  postgres: "postgresql",
  pg: "postgresql",
  ts: "typescript",
  js: "javascript",
  node: "nodedotjs",
  nodejs: "nodedotjs",
  nextjs: "nextdotjs",
  rabbit: "rabbitmq",
  chatgpt: "openai",
};

const toSiKey = (slug: string): string => {
  const clean = slug.toLowerCase().replace(/^brand:/, "").replace(/[^a-z0-9]/g, "");
  const normalized = ALIASES[clean] ?? clean;
  return `si${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
};

export const resolveSimpleIcon = (slug: string): SimpleIcon | null => {
  const key = toSiKey(slug);
  const icon = (simpleIcons as Record<string, unknown>)[key] as SimpleIcon | undefined;
  return icon && typeof icon.path === "string" ? icon : null;
};

type BrandIconProps = {
  slug: string;
  size?: number;
  color?: string;
  useBrandColor?: boolean;
};

export const BrandIcon: React.FC<BrandIconProps> = ({
  slug,
  size = 34,
  color = "#67E8F9",
  useBrandColor = false,
}) => {
  const icon = resolveSimpleIcon(slug);
  if (!icon) return null;

  const fill = useBrandColor ? `#${icon.hex}` : color;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} role="img" aria-label={icon.title}>
      <path d={icon.path} />
    </svg>
  );
};
