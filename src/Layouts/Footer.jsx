import FooterMain from "./FooterMain";
import FooterLinksBar from "./FooterTopLinks";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <FooterLinksBar />
      <FooterMain />
    </footer>
  );
};

export default Footer;