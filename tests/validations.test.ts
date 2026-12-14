import { describe, expect, it } from "vitest";
import {
  connectNodesExerciseSchema,
  diagramSchema,
  lessonSchema,
  mcqExerciseSchema,
  playgroundSchema,
  predictOutputExerciseSchema,
  progressSchema,
  reviewCodeExerciseSchema,
  visualizationSchema,
} from "@/lib/validations";

const base = {
  id: "exercise-1",
  outcome: "Explain copy-by-value",
  hints: ["Trace each assignment."],
  explanation: "Numbers are copied when assigned.",
};

const mcq = {
  ...base,
  type: "mcq" as const,
  question: "Which values print?",
  options: ["3 then 8", "8 then 8"],
  correctAnswer: 0,
  distractorNotes: { "1": "Reassignment does not change the source variable." },
};

const predictOutput = {
  ...base,
  type: "predict-output" as const,
  code: "let a = 1; a = 2; console.log(a);",
  expectedOutput: "2",
};

const connectNodes = {
  ...base,
  type: "connect-nodes" as const,
  left: ["original", "copy"],
  right: ["3", "8"],
  connections: [
    { from: "original", to: "3" },
    { from: "copy", to: "8" },
  ],
};

const reviewCode = {
  ...base,
  type: "review-code" as const,
  code: "const a = 1;\nconsole.log(b);",
  issues: [{ line: 2, explanation: "b is never declared." }],
  decoys: [{ line: 1, explanation: "This line is fine." }],
};

describe("lesson metadata", () => {
  const lesson = {
    title: "Copying Primitive Values",
    description: "Trace two variables.",
    order: 1,
    outcomes: ["Predict output", "Explain assignment"],
  };

  it("accepts 2-3 outcomes and defaults to draft", () => {
    expect(lessonSchema.parse(lesson).status).toBe("draft");
    expect(lessonSchema.safeParse({ ...lesson, outcomes: ["One", "Two", "Three"] }).success).toBe(true);
  });

  it("rejects a missing description, invalid order, or wrong outcome count", () => {
    expect(lessonSchema.safeParse({ ...lesson, description: "" }).success).toBe(false);
    expect(lessonSchema.safeParse({ ...lesson, order: 0 }).success).toBe(false);
    expect(lessonSchema.safeParse({ ...lesson, outcomes: ["Only one"] }).success).toBe(false);
    expect(lessonSchema.safeParse({ ...lesson, outcomes: ["1", "2", "3", "4"] }).success).toBe(false);
  });
});

describe("exercise schemas", () => {
  it("accepts each exercise type", () => {
    expect(mcqExerciseSchema.safeParse(mcq).success).toBe(true);
    expect(predictOutputExerciseSchema.safeParse(predictOutput).success).toBe(true);
    expect(connectNodesExerciseSchema.safeParse(connectNodes).success).toBe(true);
    expect(reviewCodeExerciseSchema.safeParse(reviewCode).success).toBe(true);
  });

  it("rejects an out-of-range correct answer or distractor note", () => {
    expect(mcqExerciseSchema.safeParse({ ...mcq, correctAnswer: 2 }).success).toBe(false);
    expect(mcqExerciseSchema.safeParse({ ...mcq, distractorNotes: { "2": "Missing option." } }).success).toBe(false);
    expect(mcqExerciseSchema.safeParse({ ...mcq, distractorNotes: { "0": "Targets the answer." } }).success).toBe(false);
  });

  it("rejects duplicate options", () => {
    expect(mcqExerciseSchema.safeParse({ ...mcq, options: ["3", "3"] }).success).toBe(false);
  });

  it("rejects invalid connections", () => {
    expect(
      connectNodesExerciseSchema.safeParse({
        ...connectNodes,
        connections: [{ from: "missing", to: "3" }],
      }).success,
    ).toBe(false);
    expect(
      connectNodesExerciseSchema.safeParse({
        ...connectNodes,
        connections: [
          { from: "original", to: "3" },
          { from: "original", to: "8" },
        ],
      }).success,
    ).toBe(false);
  });

  it("rejects flags outside the code or on the same line twice", () => {
    expect(reviewCodeExerciseSchema.safeParse({ ...reviewCode, issues: [{ line: 3, explanation: "Outside." }] }).success).toBe(false);
    expect(reviewCodeExerciseSchema.safeParse({ ...reviewCode, decoys: [{ line: 2, explanation: "Same line." }] }).success).toBe(false);
  });

  it("requires hints and an explanation", () => {
    expect(mcqExerciseSchema.safeParse({ ...mcq, hints: [] }).success).toBe(false);
    expect(mcqExerciseSchema.safeParse({ ...mcq, explanation: "" }).success).toBe(false);
  });
});

describe("visualization, playground, diagram, and progress schemas", () => {
  it("validates visualizations", () => {
    expect(
      visualizationSchema.safeParse({
        id: "copy-steps",
        renderer: "flow",
        steps: [{ narration: "Both variables hold 3.", state: {} }, { line: 3, narration: "copy becomes 8.", state: {} }],
      }).success,
    ).toBe(true);
    expect(visualizationSchema.safeParse({ id: "empty", renderer: "stack", steps: [] }).success).toBe(false);
    expect(visualizationSchema.safeParse({ id: "bad", renderer: "tree", steps: [{ narration: "x", state: {} }] }).success).toBe(false);
  });

  it("validates playgrounds", () => {
    expect(playgroundSchema.safeParse({ id: "demo", code: "let a = 1;", instruction: "Change a and run." }).success).toBe(true);
    expect(playgroundSchema.safeParse({ id: "demo", code: "let a = 1;", instruction: " " }).success).toBe(false);
  });

  it("validates diagrams", () => {
    expect(diagramSchema.safeParse({ id: "d", label: "Label", description: "Description", chart: "flowchart LR\n A-->B" }).success).toBe(true);
    expect(diagramSchema.safeParse({ id: "d", label: "Label", description: "Description", chart: "" }).success).toBe(false);
  });

  it("validates versioned progress storage", () => {
    expect(progressSchema.safeParse({ version: 1, completed: { "copying-primitive-values": "2026-12-14T10:00:00.000Z" } }).success).toBe(true);
    expect(progressSchema.safeParse({ version: 2, completed: {} }).success).toBe(false);
    expect(progressSchema.safeParse({ version: 1, completed: { lesson: "yesterday" } }).success).toBe(false);
  });
});
