type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="mono-label inline-flex items-center rounded border border-[#c8f6f9]/30 bg-[#c8f6f9] px-2.5 py-1 text-black">
      {status}
    </span>
  );
}
