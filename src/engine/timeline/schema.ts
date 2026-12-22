import type { AccentName } from "../theme/tokens";

export type DbColumn = {
  name: string;
  type: string;
  isPk?: boolean;
  isFk?: boolean;
  isUnique?: boolean;
  nullable?: boolean;
};

export type DbTableData = {
  tableName: string;
  engine?: string;
  columns: DbColumn[];
};

export type ServiceIconType =
  | "api-gateway"
  | "microservice"
  | "redis"
  | "rabbitmq"
  | "kafka"
  | "postgres"
  | "s3"
  | "llm-agent"
  | "client"
  | "cloud";

export type ServiceNodeData = {
  label: string;
  subtitle?: string;
  icon: ServiceIconType;
  badge?: string;
  status?: "active" | "idle" | "warning";
  accent?: AccentName;
};

export type CodeLanguage = "sql" | "typescript" | "json" | "yaml" | "bash";

export type CodeBlockData = {
  filename: string;
  language?: CodeLanguage;
  code: string;
  typing?: {
    startFrame: number;
    endFrame: number;
  };
};

export type CalloutData = {
  title: string;
  body?: string;
  badge?: string;
  accent?: AccentName;
};

type BaseNode = {
  id: string;
  /** Center X in 1080x1920 world space */
  x: number;
  /** Center Y in 1080x1920 world space */
  y: number;
  width?: number;
  enterAtFrame: number;
  exitAtFrame?: number;
};

export type DbTableSceneNode = BaseNode & {
  type: "db-table";
  data: DbTableData;
};

export type ServiceSceneNode = BaseNode & {
  type: "service";
  data: ServiceNodeData;
};

export type CodeBlockSceneNode = BaseNode & {
  type: "code-block";
  data: CodeBlockData;
};

export type CalloutSceneNode = BaseNode & {
  type: "callout";
  data: CalloutData;
};

export type CustomTemplateNode = BaseNode & {
  type: string;
  data: Record<string, unknown>;
};

export type SceneNode =
  | DbTableSceneNode
  | ServiceSceneNode
  | CodeBlockSceneNode
  | CalloutSceneNode
  | CustomTemplateNode;

export type ConnectionConfig = {
  id: string;
  from: string;
  to: string;
  /** Examples: "top" | "bottom" | "left" | "right" | "col:<columnName>" */
  fromAnchor?: string;
  toAnchor?: string;
  label?: string;
  startFrame: number;
  endFrame: number;
  drawDuration?: number;
  color?: AccentName;
  curve?: "bezier" | "orthogonal";
  packets?: {
    enabled: boolean;
    speed?: number;
    count?: number;
    direction?: "forward" | "backward" | "bidirectional";
  };
};

export type HighlightEvent = {
  targetId: string;
  /** Column name for db-table, or line/range ("4" or "3-5") for code-block */
  subTarget?: string;
  startFrame: number;
  endFrame: number;
  color: AccentName;
  dimOthers?: boolean;
  badgeText?: string;
};

export type CameraCue = {
  startFrame: number;
  endFrame: number;
  targetId?: string;
  fitNodeIds?: string[];
  x?: number;
  y?: number;
  zoom?: number;
};

export type CaptionCue = {
  text: string;
  startFrame: number;
  endFrame: number;
  variant?: "bottom" | "hero";
  accent?: AccentName;
  highlightWords?: string[];
};

export type SfxCue = {
  frame: number;
  sound: string;
  volume?: number;
};

export type Layer3DNode = {
  id: string;
  label: string;
  y: number;
  color?: AccentName;
  width?: number;
  depth?: number;
};

export type Layer3DConfig = {
  enabled: boolean;
  startFrame?: number;
  endFrame?: number;
  mode?: "stacked-layers" | "server-cluster";
  opacity?: number;
  layers?: Layer3DNode[];
  rotationSpeed?: number;
};

export type SceneConfig = {
  id: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  audio?: {
    voiceSrc?: string | null;
    musicSrc?: string | null;
    musicVolume?: number;
    sfx?: SfxCue[];
  };
  nodes: SceneNode[];
  connections: ConnectionConfig[];
  highlights: HighlightEvent[];
  camera?: CameraCue[];
  layer3d?: Layer3DConfig;
  captionsSource?: string;
  captionHighlights?: string[];
  captions: CaptionCue[];
};

export type TranscriptionWord = {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
};

export type TranscriptionPhrase = {
  text: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
};

export type TranscriptionFile = {
  slug: string;
  durationSec: number;
  durationInFrames: number;
  fps: number;
  words: TranscriptionWord[];
  phrases: TranscriptionPhrase[];
};
