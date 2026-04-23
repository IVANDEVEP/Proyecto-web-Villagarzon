import Carrusel from '../components/Carrusel'
import CardNoticia from '../components/CardNoticia'
import CardTramite from '../components/CardTramite'
import { FaBell, FaFileAlt, FaMoneyCheckAlt } from 'react-icons/fa'
import CardImpuesto from '../components/CardImpuesto'
import { FaGlobe, FaGavel, FaWpforms } from 'react-icons/fa'
import LogoEnlace from '../components/LogoEnlace'
import { FaRegNewspaper } from 'react-icons/fa'
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaRegFileAlt, FaCommentDots } from "react-icons/fa";
import NoticiasDestacadas from '../components/NoticiasDestacadas'

import Actualidad from '../components/Actualidad'
import Presentacion from '../components/Presentacion'
import Agenda from '../components/Agenda'
import SeccionTramites from "../components/SeccionTramites";
import ZonaTematica from "../components/ZonaTematica";






const Home = () => {
  return (
    <main className="max-w-7xl mx-auto p-6 space-y-12">
  
      <div className="space-y-0">
        <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] max-w-none">
          <Carrusel autoPlay interval={5000} />
        </div>
       <Presentacion />

      </div>

      <Actualidad />
      <Agenda />
      <SeccionTramites />
      <ZonaTematica />


      

      {/* PQRS */}
      <section className="w-full max-w-6xl mx-auto mt-12 mb-16 text-center">
        <h2 className="text-4xl font-bold text-[#084B84] mb-2 uppercase tracking-tight">
          CALIFICA EL SITIO WEB Y PQRS
        </h2>
        <div className="w-full border-t-4 border-[#084B84] max-w-5xl mx-auto my-6"></div>
        <p className="text-lg text-gray-700 max-w-4xl mx-auto mb-8">
          Para la Alcaldía de Villagarzón - Putumayo, es muy importante la retroalimentación por parte de los usuarios respecto a la usabilidad del sitio web y la atención ciudadana. Por ello, lo invitamos a que diligencie la <b>Encuesta de Usabilidad</b> y registre sus <b>PQRS</b> para conocer su opinión y poder mejorar nuestro servicio ofrecido a través de la sede electrónica.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#4178d4] hover:bg-[#2559a7] transition-all text-white font-bold text-xl rounded-full px-8 py-5 flex items-center gap-4 shadow-lg"
          >
            <FaRegFileAlt className="text-2xl" />
            ENCUESTA DE USABILIDAD
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#4178d4] hover:bg-[#2559a7] transition-all text-white font-bold text-xl rounded-full px-8 py-5 flex items-center gap-4 shadow-lg"
          >
            <FaCommentDots className="text-2xl" />
            PQRS
          </a>
        </div>
      </section>

      {/* Mapa de ubicación */}
      <section className="w-screen relative left-1/2 right-1/2 -mx-[50vw] flex flex-col items-center justify-center bg-[#FFFFFF] py-10">
        <div className="w-full my-0">
          <iframe
            title="Ubicación Alcaldía de Villagarzón"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7978.351026378733!2d-76.61743094999999!3d1.0285069999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e28af8a7b0310f9%3A0xb08aeace5a3138de!2sVillagarz%C3%B3n%2C%20Putumayo!5e0!3m2!1ses!2sco!4v1753278794069!5m2!1ses!2sco"
            width="100%"
            height="400"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </main>
  )
}

export default Home
