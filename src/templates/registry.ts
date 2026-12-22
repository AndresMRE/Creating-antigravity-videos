import React from "react";
import type {
  CalloutSceneNode,
  CodeBlockSceneNode,
  DbTableSceneNode,
  SceneNode,
  ServiceSceneNode,
} from "../engine/timeline/schema";
import type { NodeHighlightResult } from "../engine/timeline/state";
import { DbTableNode } from "./DbTableNode";
import { ServiceNode } from "./ServiceNode";
import { CodeBlockOverlay } from "./CodeBlockOverlay";
import { CalloutBadge } from "./CalloutBadge";

export const renderTemplateNode = (
  node: SceneNode,
  highlight: NodeHighlightResult,
): React.ReactNode => {
  switch (node.type) {
    case "db-table":
      return React.createElement(DbTableNode, {
        key: node.id,
        node: node as DbTableSceneNode,
        highlight,
      });
    case "service":
      return React.createElement(ServiceNode, {
        key: node.id,
        node: node as ServiceSceneNode,
        highlight,
      });
    case "code-block":
      return React.createElement(CodeBlockOverlay, {
        key: node.id,
        node: node as CodeBlockSceneNode,
        highlight,
      });
    case "callout":
      return React.createElement(CalloutBadge, {
        key: node.id,
        node: node as CalloutSceneNode,
        highlight,
      });
    default:
      return null;
  }
};
