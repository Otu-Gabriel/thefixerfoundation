"use client";

export function DeleteButton({
  action,
  label = "Delete",
  confirmText = "Delete this? The audit log will keep a record of the removal.",
}: {
  action: () => Promise<void>;
  label?: string;
  confirmText?: string;
}) {
  return (
    <button
      type="button"
      className="text-sm font-semibold text-red-700"
      onClick={() => {
        if (confirm(confirmText)) void action();
      }}
    >
      {label}
    </button>
  );
}
