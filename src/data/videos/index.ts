import type { SceneConfig } from "../../engine/timeline/schema";
import exampleDbVideo from "../example-db-video.json";
import video0Healthcheck from "./video-0-healthcheck/scene.json";
import video1QueEsCloudnative from "./video-1-que-es-cloudnative/scene.json";
import video2Factor1Cloudnative from "./video-2-factor1-cloudnative/scene.json";
import video3Factor2Cloudnative from "./video-3-factor2-cloudnative/scene.json";
import video4Factor3Cloudnative from "./video-4-factor3-cloudnative/scene.json";
import video5Factor4Cloudnative from "./video-5-factor4-cloudnative/scene.json";

export const VIDEO_ACTIVE_DEFAULT = "video-5-factor4-cloudnative";

export const SCENES: SceneConfig[] = [
  exampleDbVideo as SceneConfig,
  video0Healthcheck as SceneConfig,
  video1QueEsCloudnative as SceneConfig,
  video2Factor1Cloudnative as SceneConfig,
  video3Factor2Cloudnative as SceneConfig,
  video4Factor3Cloudnative as SceneConfig,
  video5Factor4Cloudnative as SceneConfig,
];
