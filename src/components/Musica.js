function Musica() {
  return (
    <section>
      <h2>Música</h2>
      <audio 
      autoplay
      controls>
        <source src="/assets/audio/musicaLEscala.mp3" type="audio/mpeg" />
        El teu navegador no suporta àudio.
      </audio>
    </section>
  );
}

export default Musica;
