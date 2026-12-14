"use client";

import { Component, type ReactNode } from "react";

export class DiagramBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    console.error("Authored diagram component failed");
  }

  render() {
    if (this.state.failed) {
      return (
        <p className="flex h-80 items-center text-sm text-text-secondary" role="status">
          Couldn&apos;t load this diagram. Read the description below.
        </p>
      );
    }
    return this.props.children;
  }
}
