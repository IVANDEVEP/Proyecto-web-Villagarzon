
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CardNoticia = ({ titulo, fecha, imagen, link, resumen, index }) => {

  const yStart = index % 2 === 0 ? -50 : 50;

  return (
    <motion.div
      initial={{ opacity: 0, y: yStart }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true, amount: 0.2 }}
      className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-200 p-4 flex flex-col"
    >
      <img
        src={imagen}
        alt={titulo}
        className="rounded-xl w-full h-48 object-cover mb-4"
      />
      <span className="text-xs text-[#2560ba] font-bold uppercase mb-2">
        {fecha}
      </span>
      <h4 className="font-semibold text-lg text-[#14559C] mb-2">{titulo}</h4>
      <p className="text-gray-700 mb-4">{resumen}</p>
      <Link
        to={link}
        className="text-[#2560ba] font-semibold hover:underline mt-auto"
      >
        Leer más
      </Link>
    </motion.div>
  );
};

export default CardNoticia;
