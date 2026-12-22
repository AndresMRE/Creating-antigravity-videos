import type { SceneConfig } from "../../engine/timeline/schema";
import exampleDbVideo from "../example-db-video.json";
import video0Healthcheck from "./video-0-healthcheck/scene.json";

export const VIDEO_ACTIVE_DEFAULT = "video-0-healthcheck";

export const SCENES: SceneConfig[] = [
  exampleDbVideo as SceneConfig,
  video0Healthcheck as SceneConfig,
];
