import { cn } from "@/lib/utils";

const META: Record<string, { label: string; color: string; title: string }> = {
  mysql: { label: "My", color: "#0b7a99", title: "MySQL" },
  mariadb: { label: "Ma", color: "#a13d63", title: "MariaDB" },
  tidb: { label: "Ti", color: "#d61f3c", title: "TiDB" },
  oceanbase: { label: "OB", color: "#2563eb", title: "OceanBase" },
  percona: { label: "Pc", color: "#0f766e", title: "Percona Server" },
};

// Dolphin mark used by MySQL (Material Design Icons "dolphin", Apache-2.0).
const DOLPHIN_PATH =
  "M20 7s0-4-5-4c-1.53 0-2.85.19-4 .5c-.5-.44-3.74-3.191-7 .07l2.56 2.56C2.5 10.53 4 18 4 18s-3 0-3 4l4-1l4 1c0-4-3-4-3-4s.85-5.76 7-6.82V14c2 0 2.68-1.81 2.89-3H18c4 0 5-1 5-2s-2-2-3-2m-2 1c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1";

export function DbFlavorIcon({
  flavor,
  version,
  size = 16,
  className,
}: {
  flavor?: string;
  version?: string;
  size?: number;
  className?: string;
}) {
  const key = (flavor ?? "mysql").toLowerCase();
  const meta = META[key] ?? META.mysql;
  // MySQL gets its dolphin mark instead of a letter badge.
  const showDolphin = key === "mysql";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full text-white",
        !showDolphin && "font-bold",
        className
      )}
      style={{ width: size, height: size, fontSize: Math.max(7, size * 0.42), backgroundColor: meta.color }}
      title={`${meta.title}${version ? ` ${version}` : ""}`}
      aria-label={meta.title}
    >
      {showDolphin ? (
        <svg
          viewBox="0 0 24 24"
          width={size * 0.86}
          height={size * 0.86}
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d={DOLPHIN_PATH} />
        </svg>
      ) : (
        meta.label
      )}
    </span>
  );
}
