function Footer({ text = "© 2026 BookHub. All rights reserved." }) {
  return (
    <footer className="site-footer">
      <p>{text}</p>
    </footer>
  );
}

export default Footer;