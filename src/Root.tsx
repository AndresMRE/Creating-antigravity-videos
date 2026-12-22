import React from "react";
import { Composition } from "remotion";
import { SceneRenderer } from "./engine/timeline/SceneRenderer";
import type { SceneConfig } from "./engine/timeline/schema";
import { VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./engine/theme/tokens";
import { SCENES } from "./data/videos";

type TemplatePreviewProps = {
  type?: string;
};

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ type = "db-table" }) => {
  const previewConfig: SceneConfig = {
    id: "template-preview",
    fps: VIDEO_FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
    durationInFrames: 30,
    nodes:
      type === "service"
        ? [
            {
              id: "preview-service",
              type: "service",
              x: 540,
              y: 900,
              width: 500,
              enterAtFrame: 0,
              data: {
                label: "Redis Cache",
                subtitle: "cluster-prod:6379",
                icon: "redis",
                badge: "CACHE",
                status: "active",
                accent: "rose",
              },
            },
          ]
        : type === "code-block"
          ? [
              {
                id: "preview-code",
                type: "code-block",
                x: 540,
                y: 900,
                width: 860,
                enterAtFrame: 0,
                data: {
                  filename: "query.sql",
                  language: "sql",
                  code: "SELECT id, email\nFROM users\nWHERE id = $1;",
                },
              },
            ]
          : [
              {
                id: "preview-db",
                type: "db-table",
                x: 540,
                y: 900,
                width: 780,
                enterAtFrame: 0,
                data: {
                  tableName: "users",
                  engine: "PostgreSQL",
                  columns: [
                    { name: "id", type: "UUID", isPk: true },
                    { name: "email", type: "VARCHAR(255)", isUnique: true },
                    { name: "org_id", type: "UUID", isFk: true },
                  ],
                },
              },
            ],
    connections: [],
    highlights: [],
    captions: [],
  };

  return <SceneRenderer config={previewConfig} />;
};

export const Root: React.FC = () => {
  return (
    <>
      {SCENES.map((scene) => (
        <Composition
          key={scene.id}
          id={scene.id}
          component={SceneRenderer}
          durationInFrames={scene.durationInFrames}
          fps={scene.fps || VIDEO_FPS}
          width={scene.width || VIDEO_WIDTH}
          height={scene.height || VIDEO_HEIGHT}
          defaultProps={{ config: scene, revisar: false }}
        />
      ))}

      <Composition
        id="TemplatePreview"
        component={TemplatePreview}
        durationInFrames={1}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ type: "db-table" }}
      />
    </>
  );
};
