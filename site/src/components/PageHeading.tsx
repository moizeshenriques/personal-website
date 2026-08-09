"use client";

/** Terminal-style breadcrumb heading: `~/path` */
export default function PageHeading({ path }: { path: string }) {
  return (
    <h1 className="mb-10 font-mono text-[13px] font-normal tracking-wider text-ink-mute">
      <span className="text-coral">~/</span>
      {path}
    </h1>
  );
}
