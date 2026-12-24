import type { DemoKind } from "@/lib/content";
import { JigGateDemo } from "./jig-gate-demo";
import { WorkflowDiagram } from "./workflow-diagram";
import { PermitLeaseDemo } from "./permit-lease-demo";
import { CatalogLockDiagram } from "./catalog-lock-diagram";
import { CacheReplayDemo } from "./cache-replay-demo";
import { MusterTuiDemo } from "./muster-tui-demo";

export const demos: Record<
  DemoKind,
  (props: { variant?: "folder" | "full" }) => React.ReactNode
> = {
  jig: JigGateDemo,
  workflow: WorkflowDiagram,
  permits: PermitLeaseDemo,
  catalog: CatalogLockDiagram,
  cache: CacheReplayDemo,
  muster: MusterTuiDemo,
};
