import { diagramSchema } from "@/lib/validations/diagram";

export const primitiveCopyDiagram = diagramSchema.parse({
  id: "primitive-copy",
  label: "Variable values before and after reassignment",
  description:
    "Before reassignment, original and copy both hold 3. After copy is assigned 8, original still holds 3 and copy holds 8.",
  chart: `flowchart TB
    accTitle: Copying a number
    accDescr: Before reassignment both variables hold 3. Afterwards original holds 3 and copy holds 8.
    subgraph before["After let copy = original"]
      originalBefore["original: 3"]
      copyBefore["copy: 3"]
    end
    subgraph after["After copy = 8"]
      originalAfter["original: 3"]
      copyAfter["copy: 8"]
    end
    originalBefore --> originalAfter
    copyBefore --> copyAfter`,
});
