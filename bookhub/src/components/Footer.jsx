function Footer({ text = "© 2025 BookHub. All rights reserved." }) {
  return (
    <footer className="site-footer" id="about">
      <p>{text}</p>
    </footer>
  );
}

export default Footer;