import Button from "./Button.jsx";

function Hero({ subtitle, title, description, buttonText, onExplore, image }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        {subtitle && <span className="hero-subtitle">{subtitle}</span>}
        {title && <h1>{title}</h1>}
        {description && <p>{description}</p>}
        {buttonText && <Button text={buttonText} onClick={onExplore} />}
      </div>

      {image && (
        <div className="hero-image">
          <img src={image} alt={title || "Hero banner"} />
        </div>
      )}
    </section>
  );
}

export default Hero;