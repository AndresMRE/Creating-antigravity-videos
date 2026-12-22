import type { DbTableSceneNode, SceneConfig } from "./schema";

export type ValidationIssue = {
  level: "error" | "warning";
  message: string;
};

export const validateSceneConfig = (config: SceneConfig): ValidationIssue[] => {
  const issues: ValidationIssue[] = [];
  const nodeMap = new Map(config.nodes.map((n) => [n.id, n]));

  if (!config.id) issues.push({ level: "error", message: "SceneConfig.id es obligatorio." });
  if (config.durationInFrames <= 0) {
    issues.push({ level: "error", message: "durationInFrames debe ser mayor a 0." });
  }

  for (const node of config.nodes) {
    if (node.enterAtFrame < 0 || node.enterAtFrame >= config.durationInFrames) {
      issues.push({
        level: "warning",
        message: `Nodo "${node.id}" tiene enterAtFrame=${node.enterAtFrame} fuera de [0, ${config.durationInFrames}).`,
      });
    }
  }

  for (const conn of config.connections) {
    if (!nodeMap.has(conn.from)) {
      issues.push({ level: "error", message: `Conexión "${conn.id}": nodo origen "${conn.from}" no existe.` });
    }
    if (!nodeMap.has(conn.to)) {
      issues.push({ level: "error", message: `Conexión "${conn.id}": nodo destino "${conn.to}" no existe.` });
    }
    if (conn.startFrame >= conn.endFrame) {
      issues.push({ level: "error", message: `Conexión "${conn.id}": startFrame >= endFrame.` });
    }
  }

  for (const hl of config.highlights) {
    const target = nodeMap.get(hl.targetId);
    if (!target) {
      issues.push({ level: "error", message: `Highlight apunta a targetId inexistente "${hl.targetId}".` });
      continue;
    }
    if (hl.startFrame >= hl.endFrame) {
      issues.push({ level: "error", message: `Highlight en "${hl.targetId}": startFrame >= endFrame.` });
    }
    if (hl.subTarget && target.type === "db-table") {
      const dbNode = target as DbTableSceneNode;
      const exists = dbNode.data.columns.some((c) => c.name === hl.subTarget);
      if (!exists) {
        issues.push({
          level: "error",
          message: `Highlight en "${hl.targetId}": columna "${hl.subTarget}" no existe en la tabla.`,
        });
      }
    }
  }

  for (const cue of config.camera ?? []) {
    if (cue.targetId && !nodeMap.has(cue.targetId)) {
      issues.push({ level: "error", message: `CameraCue apunta a targetId inexistente "${cue.targetId}".` });
    }
    for (const id of cue.fitNodeIds ?? []) {
      if (!nodeMap.has(id)) {
        issues.push({ level: "error", message: `CameraCue fitNodeIds incluye nodo inexistente "${id}".` });
      }
    }
  }

  return issues;
};
