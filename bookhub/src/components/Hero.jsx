import Button from "./Button";

function Hero({ badgeText, title, description, buttonText, onExplore, image }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        {badgeText && <span className="hero-badge">{badgeText}</span>}
        {title && <h1>{title}</h1>}
        {description && <p>{description}</p>}
        {buttonText && (
          <Button
            text={buttonText}
            icon="📖"
            onClick={onExplore}
            className="hero-btn"
          />
        )}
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