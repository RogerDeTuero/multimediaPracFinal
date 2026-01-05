
import './HeroVideo.css';

function HeroVideo() {
  return (
    <div className="hero-video-container">
      <video
        className="hero-video-small"
        autoPlay
        loop
        muted
        playsInline
        controls={false}
      >
        <source src="/assets/video/fauna.mp4" type="video/mp4" />
        El teu navegador no suporta vídeo.
      </video>
    </div>
  );
}

export default HeroVideo;
