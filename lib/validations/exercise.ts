import { z } from "zod";

const id = z.string().trim().min(1);
const text = z.string().trim().min(1);
const hints = z.array(text).min(1).max(2);

const exerciseBase = {
  id,
  outcome: text,
  hints,
  explanation: text,
};

export const mcqExerciseSchema = z
  .object({
    ...exerciseBase,
    type: z.literal("mcq"),
    question: text,
    options: z.array(text).min(2),
    correctAnswer: z.number().int().nonnegative(),
    distractorNotes: z.record(z.string().regex(/^\d+$/), text).optional(),
  })
  .superRefine((exercise, ctx) => {
    if (new Set(exercise.options).size !== exercise.options.length) {
      ctx.addIssue({ code: "custom", message: "Options must be unique.", path: ["options"] });
    }
    if (exercise.correctAnswer >= exercise.options.length) {
      ctx.addIssue({
        code: "custom",
        message: "correctAnswer must be an index of an option.",
        path: ["correctAnswer"],
      });
    }
    for (const index of Object.keys(exercise.distractorNotes ?? {})) {
      const optionIndex = Number(index);
      if (optionIndex >= exercise.options.length) {
        ctx.addIssue({
          code: "custom",
          message: `distractorNotes refers to missing option ${index}.`,
          path: ["distractorNotes", index],
        });
      }
      if (optionIndex === exercise.correctAnswer) {
        ctx.addIssue({
          code: "custom",
          message: "distractorNotes must not target the correct answer.",
          path: ["distractorNotes", index],
        });
      }
    }
  });

export const predictOutputExerciseSchema = z.object({
  ...exerciseBase,
  type: z.literal("predict-output"),
  code: z.string().trim().min(1),
  expectedOutput: z.string().min(1),
});

const connectionSchema = z.object({ from: text, to: text });

export const connectNodesExerciseSchema = z
  .object({
    ...exerciseBase,
    type: z.literal("connect-nodes"),
    left: z.array(text).min(2),
    right: z.array(text).min(2),
    connections: z.array(connectionSchema).min(1),
  })
  .superRefine((exercise, ctx) => {
    const from = new Set<string>();
    const to = new Set<string>();
    const pairs = new Set<string>();

    exercise.connections.forEach((connection, index) => {
      if (!exercise.left.includes(connection.from)) {
        ctx.addIssue({ code: "custom", message: `"${connection.from}" is not in left.`, path: ["connections", index, "from"] });
      }
      if (!exercise.right.includes(connection.to)) {
        ctx.addIssue({ code: "custom", message: `"${connection.to}" is not in right.`, path: ["connections", index, "to"] });
      }
      if (from.has(connection.from)) {
        ctx.addIssue({ code: "custom", message: "Each left item can connect only once.", path: ["connections", index, "from"] });
      }
      if (to.has(connection.to)) {
        ctx.addIssue({ code: "custom", message: "Each right item can connect only once.", path: ["connections", index, "to"] });
      }
      const pair = `${connection.from}\u0000${connection.to}`;
      if (pairs.has(pair)) {
        ctx.addIssue({ code: "custom", message: "Duplicate connection.", path: ["connections", index] });
      }
      from.add(connection.from);
      to.add(connection.to);
      pairs.add(pair);
    });
  });

const flagSchema = z.object({
  line: z.number().int().positive(),
  explanation: text,
});

export const reviewCodeExerciseSchema = z
  .object({
    ...exerciseBase,
    type: z.literal("review-code"),
    code: z.string().trim().min(1),
    issues: z.array(flagSchema).min(1),
    decoys: z.array(flagSchema),
  })
  .superRefine((exercise, ctx) => {
    const lineCount = exercise.code.split("\n").length;
    const flagged = new Map<number, string>();

    for (const [kind, flags] of [["issues", exercise.issues], ["decoys", exercise.decoys]] as const) {
      flags.forEach((flag, index) => {
        if (flag.line > lineCount) {
          ctx.addIssue({ code: "custom", message: `Line ${flag.line} is outside the code block.`, path: [kind, index, "line"] });
        }
        const previous = flagged.get(flag.line);
        if (previous) {
          ctx.addIssue({ code: "custom", message: `Line ${flag.line} is already flagged in ${previous}.`, path: [kind, index, "line"] });
        }
        flagged.set(flag.line, kind);
      });
    }
  });

export const exerciseSchema = z.discriminatedUnion("type", [
  mcqExerciseSchema,
  predictOutputExerciseSchema,
  connectNodesExerciseSchema,
  reviewCodeExerciseSchema,
]);

export type Exercise = z.infer<typeof exerciseSchema>;
export type McqExercise = z.infer<typeof mcqExerciseSchema>;
export type PredictOutputExercise = z.infer<typeof predictOutputExerciseSchema>;
export type ConnectNodesExercise = z.infer<typeof connectNodesExerciseSchema>;
export type ReviewCodeExercise = z.infer<typeof reviewCodeExerciseSchema>;
