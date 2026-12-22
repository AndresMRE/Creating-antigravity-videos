import type { SceneConfig } from "../../engine/timeline/schema";
import exampleDbVideo from "../example-db-video.json";
import video0Healthcheck from "./video-0-healthcheck/scene.json";
import video1QueEsCloudnative from "./video-1-que-es-cloudnative/scene.json";
import video2Factor1Cloudnative from "./video-2-factor1-cloudnative/scene.json";

export const VIDEO_ACTIVE_DEFAULT = "video-2-factor1-cloudnative";

export const SCENES: SceneConfig[] = [
  exampleDbVideo as SceneConfig,
  video0Healthcheck as SceneConfig,
  video1QueEsCloudnative as SceneConfig,
  video2Factor1Cloudnative as SceneConfig,
];
