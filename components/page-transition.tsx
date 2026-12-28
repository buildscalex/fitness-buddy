import { type ReactNode, ViewTransition } from "react";

/** The next page opens from the centre, like lift doors. The CSS is in globals.css. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="doors" exit="behind" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
