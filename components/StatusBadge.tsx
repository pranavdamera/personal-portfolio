type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="text-sm text-zinc-500">
      {status}
    </span>
  );
}
