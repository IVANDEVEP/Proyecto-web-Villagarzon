
import { useEffect, useRef } from "react";
import {
  HiBold,
  HiItalic,
  HiUnderline,
  HiListBullet,
  HiLink,
  HiTrash,
} from "react-icons/hi2";
import {
  FaListOl,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaHeading,
  FaParagraph,
} from "react-icons/fa";

const CONTENT_CLASS = "mini-editor-content";

export default function MiniEditor({
  label,
  value = "",
  onChange,
  placeholder = "",
}) {
  const ref = useRef(null);

  useEffect(() => {
    try {
      document.execCommand("defaultParagraphSeparator", false, "p");
    } catch {}
  }, []);


  useEffect(() => {
    if (ref.current && value != null && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || "";
    }
  }, [value]);

  const exec = (cmd, arg = null) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
  };

  const formatBlock = (tag) => {
    ref.current?.focus();
    for (const arg of [tag, `<${tag.toLowerCase()}>`]) {
      try {
        document.execCommand("formatBlock", false, arg);
        break;
      } catch {}
    }
  };

  const createLink = () => {
    const url = prompt("URL del enlace:");
    if (url) exec("createLink", url);
  };

  const clear = () => exec("removeFormat");

  return (
    <div className="rounded-xl border border-gray-200">

      <style>{`
        .${CONTENT_CLASS} ul { list-style: disc; padding-left: 1.25rem; margin: .5rem 0; }
        .${CONTENT_CLASS} ol { list-style: decimal; padding-left: 1.25rem; margin: .5rem 0; }
        .${CONTENT_CLASS} li { margin: .25rem 0; }
        .${CONTENT_CLASS} a { color: #1d4ed8; text-decoration: underline; }
        .${CONTENT_CLASS} p { margin: .5rem 0; font-size: 1rem; line-height: 1.6; }
        .${CONTENT_CLASS} h2 { margin: .75rem 0 .5rem; font-weight: 700; line-height: 1.3; font-size: 1.375rem; }
      `}</style>

      {label ? (
        <div className="px-4 py-3 border-b bg-gray-50 text-sm font-semibold text-gray-700">
          {label}
        </div>
      ) : null}


      <div className="px-3 py-2 flex flex-wrap gap-2 border-b bg-white">

        <button
          type="button"
          onClick={() => formatBlock("H2")}
          className="px-3 py-2 rounded hover:bg-gray-100 text-sm inline-flex items-center gap-2"
          title="Título (grande)"
          aria-label="Título"
        >
          <FaHeading /> Título
        </button>
        <button
          type="button"
          onClick={() => formatBlock("P")}
          className="px-3 py-2 rounded hover:bg-gray-100 text-sm inline-flex items-center gap-2"
          title="Párrafo"
          aria-label="Párrafo"
        >
          <FaParagraph /> Párrafo
        </button>

        <span className="w-px bg-gray-200 mx-1" />


        <button
          type="button"
          onClick={() => exec("bold")}
          className="p-2 rounded hover:bg-gray-100"
          title="Negrita"
          aria-label="Negrita"
        >
          <HiBold />
        </button>
        <button
          type="button"
          onClick={() => exec("italic")}
          className="p-2 rounded hover:bg-gray-100"
          title="Cursiva"
          aria-label="Cursiva"
        >
          <HiItalic />
        </button>
        <button
          type="button"
          onClick={() => exec("underline")}
          className="p-2 rounded hover:bg-gray-100"
          title="Subrayado"
          aria-label="Subrayado"
        >
          <HiUnderline />
        </button>

        <span className="w-px bg-gray-200 mx-1" />

        {/* Listas */}
        <button
          type="button"
          onClick={() => exec("insertUnorderedList")}
          className="p-2 rounded hover:bg-gray-100"
          title="Lista con viñetas"
          aria-label="Lista con viñetas"
        >
          <HiListBullet />
        </button>
        <button
          type="button"
          onClick={() => exec("insertOrderedList")}
          className="p-2 rounded hover:bg-gray-100"
          title="Lista numerada"
          aria-label="Lista numerada"
        >
          <FaListOl />
        </button>

        <span className="w-px bg-gray-200 mx-1" />


        <button
          type="button"
          onClick={() => exec("justifyLeft")}
          className="p-2 rounded hover:bg-gray-100"
          title="Alinear a la izquierda"
          aria-label="Alinear a la izquierda"
        >
          <FaAlignLeft />
        </button>
        <button
          type="button"
          onClick={() => exec("justifyCenter")}
          className="p-2 rounded hover:bg-gray-100"
          title="Centrar"
          aria-label="Centrar"
        >
          <FaAlignCenter />
        </button>
        <button
          type="button"
          onClick={() => exec("justifyRight")}
          className="p-2 rounded hover:bg-gray-100"
          title="Alinear a la derecha"
          aria-label="Alinear a la derecha"
        >
          <FaAlignRight />
        </button>

        <span className="w-px bg-gray-200 mx-1" />


        <button
          type="button"
          onClick={createLink}
          className="p-2 rounded hover:bg-gray-100"
          title="Enlace"
          aria-label="Enlace"
        >
          <HiLink />
        </button>
        <button
          type="button"
          onClick={clear}
          className="p-2 rounded hover:bg-gray-100"
          title="Limpiar formato"
          aria-label="Limpiar formato"
        >
          <HiTrash />
        </button>
      </div>


      <div
        ref={ref}
        contentEditable
        spellCheck={false}
        onInput={(e) => onChange?.(e.currentTarget.innerHTML)}
        className={`${CONTENT_CLASS} min-h-[160px] p-4 outline-none`}
        data-placeholder={placeholder}
        style={{ minHeight: 160 }}
      />
    </div>
  );
}
