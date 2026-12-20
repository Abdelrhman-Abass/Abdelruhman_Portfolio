"use client";

import React from "react";

type SceneErrorBoundaryProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

type SceneErrorBoundaryState = {
  hasError: boolean;
};

export default class SceneErrorBoundary extends React.Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("[scene] 3D scene failed, using the fallback.", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }

    return this.props.children;
  }
}
