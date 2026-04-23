
export default function ServiceItem({ icon: Icon, children, href }) {
  return (
    <a
      href={href || "#"}
      className="flex items-center gap-3 px-2 py-1 rounded-lg hover:bg-blue-50 transition text-lg text-[#0B3366]"
    >
      <Icon className="text-[#2560ba] w-6 h-6 shrink-0" />
      <span className="group-hover:underline">{children}</span>
    </a>
  );
}
