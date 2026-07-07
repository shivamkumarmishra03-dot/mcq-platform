import { StudioShell } from "@/apps/studio/components/StudioShell";

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <StudioShell>{children}</StudioShell>; }
