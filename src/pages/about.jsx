const team = [
  {
    name: 'Arriaga Romero Juan Ivan',
    photo: '/team/Ivan.jpeg',
    bio: 'Cree el componente de item y la pagina de home. Un gusto mío es el ajedrez, es mi pasatiempo favorito',
  },
  {
    name: 'Arce Zuñiga Irvin Alexander',
    photo: '/team/Irvin.jpeg',
    bio: 'Realicé principalmente la creación del header, el filtro y el status. Me gusta la tecnología, aprender programación y trabajar en proyectos donde pueda desarrollar nuevas habilidades.',
  },
  {
    name: 'Gutierrez Vargas Ricardo',
    photo: '/team/Ricardo.jpeg',
    bio: 'Realicé principalmente la creación del main y el desglose del html. También participé en el diseño de la pag. Me gusta mucho programar html y trabajar en proyectos donde trabaje con personas de diferente area de experiencia.',
  },
  {
    name: 'Quezada Guzman Heber Gadiel',
    photo: '/team/Heber.jpeg',
    bio: 'Ayudé a programar los detalles de algunos items, agregando componentes. Me gusta jugar fútbol',
  },
    {
    name: 'Reyes Mendoza Cesar Javier',
    photo: '/team/Cesar.jpeg',
    bio: 'Codifique parte del codigo, principalmente esta pagina y las categorias, tambien parte del diseño. Me gustan videojuegos y el futbol ',
  },
]

const AboutPage = () => (
  <main className="about">
    <h1>¿Quiénes somos?</h1>

    <section className="about__section">
      <h2>Objetivo del proyecto</h2>
      <p>El objetivo principal de este proyecto es ofrecer una app web donde los jugadores y aficionados de Counter-Strike 2 puedan explorar de forma rápida y ordenada los objetos del juego: skins, cajas, stickers, agentes, llaves y coleccionables. A partir de una API pública, la aplicación presenta cada objeto con su imagen, su tipo y su rareza, y permite buscarlo por nombre, filtrarlo por rareza y elegir cuántos resultados ver en pantalla.</p>
    </section>

    <section className="about__section">
      <h2>Por qué elegimos esta API</h2>
      <p>Elegimos la API de CSGO porque es pública y gratuita. Sus datos están organizados en categorías (skins, cajas, stickers, etc.), lo que facilita crear una navegación clara y reutilizar los mismos componentes en todas ellas. Como cada objeto incluye imagen, nombre, tipo y rareza con su color, etc. nos permitió construir tarjetas atractivas, una página de detalle y filtros por nombre y rareza. Además, Counter-Strike 2 es un videojuego muy popular, por lo que el tema resulta cercano e interesante para el público al que va dirigida la aplicación. En un inicio se planteó la idea de implementar un pequeño minijuego visual de abrir cajas, por tiempo quedó en pausa.</p>
    </section>

    <section className="about__section">
      <h2>El equipo</h2>
      <div className="team">
        {team.map((m) => (
          <article key={m.name} className="member">
            <img src={m.photo} alt={`Foto de ${m.name}`} loading="lazy" />
            <div className="member__body">
              <h3>{m.name}</h3>
              <p>{m.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  </main>
)

export default AboutPage