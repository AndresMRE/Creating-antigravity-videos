import React from "react";
import type {
  CalloutSceneNode,
  CatActorSceneNode,
  CodeBlockSceneNode,
  CustomTemplateNode,
  DbTableSceneNode,
  Prop2DSceneNode,
  SceneNode,
  ServiceSceneNode,
} from "../engine/timeline/schema";
import type { NodeHighlightResult } from "../engine/timeline/state";
import { DbTableNode } from "./DbTableNode";
import { ServiceNode } from "./ServiceNode";
import { CodeBlockOverlay } from "./CodeBlockOverlay";
import { CalloutBadge } from "./CalloutBadge";
import { CatActorNode } from "./characters/CatActorNode";
import { InteractiveProp } from "./props/InteractiveProp";
import { Stage2DNode } from "./Stage2DNode";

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
    case "cat-actor":
      return React.createElement(CatActorNode, {
        key: node.id,
        node: node as CatActorSceneNode,
        highlight,
      });
    case "prop-2d":
      return React.createElement(InteractiveProp, {
        key: node.id,
        node: node as Prop2DSceneNode,
        highlight,
      });
    case "stage-2d":
      return React.createElement(Stage2DNode, {
        key: node.id,
        node: node as CustomTemplateNode,
        highlight,
      });
    default:
      return null;
  }
};
