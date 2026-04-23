import React from "react";
import { AiOutlineDatabase, AiOutlineUser, AiOutlineFileText, AiOutlineCheckCircle, AiOutlineQuestionCircle, AiOutlineTeam } from "react-icons/ai";
import ciudadImg from "../assets/ciudad.jpg";

const itemsTramites = [
  { icon: <AiOutlineDatabase />, text: "Portafolio de trámites SUIT", url: "#" },
  { icon: <AiOutlineFileText />, text: "Portafolio de servicios", url: "#" },
  { icon: <AiOutlineCheckCircle />, text: "Accesos directos a servicios", url: "#" },
  { icon: <AiOutlineUser />, text: "Trámites en Línea Alcaldía de Villagarzón", url: "#" },
  { icon: <AiOutlineDatabase />, text: "Trámites GOV.CO", url: "#" },
];

const itemsCanales = [
  { icon: <AiOutlineTeam />, text: "Información de Contacto", url: "#" },
  { icon: <AiOutlineTeam />, text: "Ubicación de sus sedes", url: "#" },
  { icon: <AiOutlineTeam />, text: "Información general sobre la ciudad de Villagarzón", url: "#" },
];

const AtencionCiudadania = () => {
  return (
    <div className="bg-[#f8fafd] min-h-screen">
      {/* Header */}
      <div
        className="w-full h-[340px] flex items-center justify-center relative"
        style={{
          backgroundImage: `url(${ciudadImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        <h1
          className="relative z-10 text-white font-extrabold text-4xl md:text-5xl text-center drop-shadow-lg"
          style={{ textShadow: "2px 2px 8px #1e3a8a, 0 1px 2px #0008" }}
        >
          Atención y Servicios a la ciudadanía
        </h1>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto mt-6 px-4 text-sm text-[#2261bc]">
        <span className="text-gray-500">Inicio</span> {" > "}
        <span>Atención y Servicios a la ciudadanía</span>
      </div>

      {/* Secciones */}
      <div className="max-w-7xl mx-auto mt-10 px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Columna 1 */}
        <div>
          {/* Trámites y Servicios */}
          <h2 className="text-2xl font-bold text-[#123c7b] mb-4">Trámites y Servicios</h2>
          <ul className="mb-8 space-y-2">
            {itemsTramites.map((item, idx) => (
              <li key={idx}>
                <a
                  href={item.url}
                  className="flex items-center gap-2 px-2 py-2 rounded-lg transition
                             hover:bg-[#e6eefc] hover:text-[#2261bc] font-medium text-[#123c7b] group"
                  style={{ fontSize: "1.15rem" }}
                >
                  <span
                    className="text-[#2261bc] group-hover:text-[#123c7b] transition drop-shadow"
                    style={{
                      fontSize: "1.35rem",
                      filter: "drop-shadow(0 1px 1px #c7dbfc)",
                    }}
                  >
                    {item.icon}
                  </span>
                  <span className="group-hover:font-bold transition">{item.text}</span>
                </a>
              </li>
            ))}
          </ul>

  
          <h2 className="text-2xl font-bold text-[#123c7b] mb-4">Canales y Puntos de Atención</h2>
          <ul className="mb-8 space-y-2">
            {itemsCanales.map((item, idx) => (
              <li key={idx}>
                <a
                  href={item.url}
                  className="flex items-center gap-2 px-2 py-2 rounded-lg transition
                             hover:bg-[#e6eefc] hover:text-[#2261bc] font-medium text-[#123c7b] group"
                  style={{ fontSize: "1.15rem" }}
                >
                  <span
                    className="text-[#2261bc] group-hover:text-[#123c7b] transition drop-shadow"
                    style={{
                      fontSize: "1.35rem",
                      filter: "drop-shadow(0 1px 1px #c7dbfc)",
                    }}
                  >
                    {item.icon}
                  </span>
                  <span className="group-hover:font-bold transition">{item.text}</span>
                </a>
              </li>
            ))}
          </ul>

        </div>

      </div>

    </div>
  );
};

export default AtencionCiudadania;
