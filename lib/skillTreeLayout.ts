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
}

export interface TreeBranch {
  from: { x: number; y: number };
  to: { x: number; y: number };
  controlOffset: number;
  categoryId: string;
}

export function computeTreeLayout(
  categories: SkillCategory[],
  width: number,
  height: number,
  vertical: boolean
): { nodes: TreeNode[]; branches: TreeBranch[] } {
  const nodes: TreeNode[] = [];
  const branches: TreeBranch[] = [];

  const rootX = vertical ? width / 2 : 80;
  const rootY = vertical ? 40 : height / 2;
  nodes.push({ id: "root", label: "CS", x: rootX, y: rootY, radius: 24, type: "root" });

  const catCount = categories.length;

  categories.forEach((cat, ci) => {
    let catX: number, catY: number;
    if (vertical) {
      const spacing = width / (catCount + 1);
      catX = spacing * (ci + 1);
      catY = 140;
    } else {
      const spacing = height / (catCount + 1);
      catX = 240;
      catY = spacing * (ci + 1);
    }

    nodes.push({ id: cat.id, label: cat.label, x: catX, y: catY, radius: 18, type: "category", categoryId: cat.id });
    branches.push({ from: { x: rootX, y: rootY }, to: { x: catX, y: catY }, controlOffset: 30 + ci * 8, categoryId: cat.id });

    const skillCount = cat.skills.length;
    cat.skills.forEach((skill, si) => {
      let sx: number, sy: number;
      if (vertical) {
        const arcSpan = Math.min(120, skillCount * 28);
        const arcStart = catX - arcSpan / 2;
        sx = arcStart + (arcSpan / Math.max(skillCount - 1, 1)) * si;
        sy = catY + 80 + (si % 2) * 30;
      } else {
        const arcSpan = Math.min(100, skillCount * 22);
        const arcStart = catY - arcSpan / 2;
        sx = catX + 140 + (si % 2) * 40;
        sy = arcStart + (arcSpan / Math.max(skillCount - 1, 1)) * si;
      }

      const skillId = `${cat.id}-${skill.name}`;
      nodes.push({ id: skillId, label: skill.name, x: sx, y: sy, radius: 10 + skill.proficiency * 1.5, type: "skill", categoryId: cat.id, skill });
      branches.push({ from: { x: catX, y: catY }, to: { x: sx, y: sy }, controlOffset: 15 + si * 3, categoryId: cat.id });
    });
  });

  return { nodes, branches };
}
