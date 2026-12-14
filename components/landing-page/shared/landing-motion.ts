export const LANDING_MOTION = {
  easeOut: [0.23, 1, 0.32, 1] as [number, number, number, number],
  entranceDuration: 0.2,
  entranceOffset: "translateY(12px)",
  restingTransform: "translateY(0px)",
  stagger: [0, 0.08, 0.16, 0.24, 0.32, 0] as const,
  viewport: { margin: "0px 0px -80px 0px", amount: "some" } as const,
};
