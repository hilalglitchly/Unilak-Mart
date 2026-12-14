import { ViewTransition, type ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="vt-page-enter" exit="vt-page-exit" default="none">
      <div className="page-transition-stage">{children}</div>
    </ViewTransition>
  );
}
