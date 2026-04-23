const LogoEnlace = ({ src, alt, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block hover:opacity-80 transition"
    >
      <img
        src={src}
        alt={alt}
        className="h-16 w-auto object-contain mx-auto"
      />
    </a>
  )
}

export default LogoEnlace
