import Link from "next/link";

export function AdminHeader({ title, text, href, action }: { title: string; text?: string; href?: string; action?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl text-navy">{title}</h1>
        {text && <p className="mt-1 max-w-2xl text-sm text-muted">{text}</p>}
      </div>
      {href && action && (
        <Link href={href} className="btn-primary">
          {action}
        </Link>
      )}
    </div>
  );
}

export function TextField({
  label,
  name,
  defaultValue = "",
  required = false,
  type = "text",
  placeholder = "",
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input className="field" name={name} defaultValue={defaultValue} required={required} type={type} placeholder={placeholder} />
    </label>
  );
}

export function AreaField({ label, name, defaultValue = "", rows = 5 }: { label: string; name: string; defaultValue?: string; rows?: number }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <textarea className="field" name={name} defaultValue={defaultValue} rows={rows} />
    </label>
  );
}

export function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select className="field" name={name} defaultValue={defaultValue}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Check({ label, name, defaultChecked = false }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 text-sm text-navy">
      <input type="hidden" name={name} value="false" />
      <input type="checkbox" name={name} value="true" defaultChecked={defaultChecked} className="h-4 w-4 accent-orange" />
      {label}
    </label>
  );
}

const publishOptions = [
  { value: "PUBLISHED", label: "Published" },
  { value: "DRAFT", label: "Draft" },
];

export function PublishSelect({ defaultValue = "PUBLISHED" }: { defaultValue?: string }) {
  return <SelectField label="Visibility" name="status" defaultValue={defaultValue} options={publishOptions} />;
}
