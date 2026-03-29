import { type SkillCategory, type SkillDetail } from "./data";

export interface TreeNode {
  id: string;
  label: string;
  x: number;
  y: number;
  radius: number;
  type: "root" | "category" | "skill";
  categoryId?: string;
  skill?: SkillDetail;
  layerIndex: number;
}

export interface TreeBranch {
  from: { x: number; y: number };
  to: { x: number; y: number };
  categoryId: string;
}

/**
 * Neural network layout:
 * - Input layer (left): single "CS" node
 * - Hidden layers: one per category, sorted by skill count (most → least)
 * - Each layer's nodes = the skills in that category
 * - Connections: every node connects to every node in the next layer
 */
export function computeTreeLayout(
  categories: SkillCategory[],
  width: number,
  height: number,
): { nodes: TreeNode[]; branches: TreeBranch[]; sortedCategories: SkillCategory[] } {
  const nodes: TreeNode[] = [];
  const branches: TreeBranch[] = [];

  // Sort categories by skill count descending
  const sorted = [...categories].sort((a, b) => b.skills.length - a.skills.length);

  const totalLayers = sorted.length + 2; // root + categories + output
  const leftPad = 20;
  const rightPad = 60; // room for output label
  const usableWidth = width - leftPad - rightPad;
  const layerGap = usableWidth / (totalLayers - 1);
  const padding = 30;

  // Build layers: layer 0 = root, layer 1..N = categories
  const layers: { x: number; nodes: TreeNode[] }[] = [];

  // Layer 0: Root
  const rootX = leftPad;
  const rootY = height / 2;
  const rootNode: TreeNode = {
    id: "root",
    label: "CS",
    x: rootX,
    y: rootY,
    radius: 16,
    type: "root",
    layerIndex: 0,
  };
  nodes.push(rootNode);
  layers.push({ x: rootX, nodes: [rootNode] });

  // Layers 1..N: one per category
  sorted.forEach((cat, ci) => {
    const layerX = leftPad + layerGap * (ci + 1);
    const skillCount = cat.skills.length;
    const availableHeight = height - padding * 2;
    const gap = availableHeight / (skillCount + 1);

    const layerNodes: TreeNode[] = [];

    cat.skills.forEach((skill, si) => {
      const sy = padding + gap * (si + 1);
      const skillNode: TreeNode = {
        id: `${cat.id}-${skill.name}`,
        label: skill.name,
        x: layerX,
        y: sy,
        radius: 5 + skill.proficiency * 1.2,
        type: "skill",
        categoryId: cat.id,
        skill,
        layerIndex: ci + 1,
      };
      nodes.push(skillNode);
      layerNodes.push(skillNode);
    });

    // Category label node (not rendered as circle, just for reference)
    // We'll render the category name as a header above the layer instead

    layers.push({ x: layerX, nodes: layerNodes });
  });

  // Connections: each layer connects to the next layer (fully connected)
  for (let l = 0; l < layers.length - 1; l++) {
    const fromLayer = layers[l];
    const toLayer = layers[l + 1];
    const toCatId = toLayer.nodes[0]?.categoryId || "root";

    for (const fromNode of fromLayer.nodes) {
      for (const toNode of toLayer.nodes) {
        branches.push({
          from: { x: fromNode.x, y: fromNode.y },
          to: { x: toNode.x, y: toNode.y },
          categoryId: toCatId,
        });
      }
    }
  }

  // Output node — far right
  const outputX = leftPad + layerGap * (totalLayers - 1) + 30;
  const outputY = height / 2;
  const outputNode: TreeNode = {
    id: "output",
    label: "Atharva 🚀",
    x: outputX,
    y: outputY,
    radius: 16,
    type: "root",
    layerIndex: totalLayers,
  };
  nodes.push(outputNode);

  // Connect last layer → output
  const lastLayer = layers[layers.length - 1];
  for (const fromNode of lastLayer.nodes) {
    branches.push({
      from: { x: fromNode.x, y: fromNode.y },
      to: { x: outputX, y: outputY },
      categoryId: lastLayer.nodes[0]?.categoryId || "root",
    });
  }

  return { nodes, branches, sortedCategories: sorted };
}
