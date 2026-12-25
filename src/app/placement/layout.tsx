import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion-provider";

// This route renders without AppShell, so it brings its own provider.
export default function Layout({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}
