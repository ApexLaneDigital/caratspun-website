const mobileHeroVideo =
  'https://res.cloudinary.com/pwpraklu/video/upload/v1795073931/Caratspun_Ad_share.mp4';
const mobileHeroPoster =
  'https://res.cloudinary.com/pwpraklu/video/upload/so_0,q_auto,f_jpg,w_720/v1795073931/Caratspun_Ad_share.jpg';

export default function HeroVideo() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={mobileHeroPoster}
      className="absolute inset-0 h-full w-full object-cover object-center"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={mobileHeroVideo} type="video/mp4" />
    </video>
  );
}
