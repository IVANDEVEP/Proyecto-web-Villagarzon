
export default function ServiceSection({ title, children }) {
  return (
    <div className="mb-12">
      <h3 className="text-2xl font-bold mb-5 text-[#0B3366]">{title}</h3>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}
