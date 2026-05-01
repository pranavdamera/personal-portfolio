type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#4AA38A]/35 bg-[#4AA38A]/10 px-3 py-1 text-xs font-medium text-[#BFEFDE]">
      {status}
    </span>
  );
}
