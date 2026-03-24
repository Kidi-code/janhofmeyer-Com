import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container py-12 section-padding">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-lg font-bold mb-3">Janoffmeyer Community CS</h4>
          <p className="text-sm opacity-80 max-w-xs">
            Empowering communities through sustainable development, education,
            and clean water initiatives since 2000.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <Link to="/" className="hover:opacity-100 transition-opacity">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/posts"
                className="hover:opacity-100 transition-opacity"
              >
                Posts
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:opacity-100 transition-opacity"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/donate"
                className="hover:opacity-100 transition-opacity"
              >
                Donate
              </Link>
            </li>
            <li>
              <Link
                to="/volunteer"
                className="hover:opacity-100 transition-opacity"
              >
                Volunteer
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:opacity-100 transition-opacity"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-3">Stay Connected</h4>
          <p className="text-sm opacity-80">
            Follow us on social media for the latest updates on our projects and
            impact go under contact to connect.
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-8 pt-6 flex items-center justify-center gap-1 text-sm opacity-70">
        developed <Heart size={14} className="fill-current" /> by Auger
      </div>
    </div>
  </footer>
);

export default Footer;
