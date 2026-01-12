import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="pt-10">
      {/* Main Footer Section */}
      <footer className="footer p-10 bg-indigo-900 text-white">
        <aside>
          {/* Logo / Brand Icon */}
          <div className="flex items-center gap-2 mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-10 h-10 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.499 5.258 50.558 50.558 0 00-2.658.813m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
              />
            </svg>
            <span className="text-3xl font-bold tracking-wide">
              ScholarStream
            </span>
          </div>
          <p className="font-medium max-w-xs">
            Simplifying the journey to financial aid. <br />
            Find, Apply, and Succeed with the best scholarship opportunities
            worldwide.
          </p>
        </aside>

        {/* Navigation Links */}
        <nav>
          <header className="footer-title text-white opacity-100">
            Platform
          </header>
          <Link
            to="/"
            className="link link-hover hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            to="/scholarships"
            className="link link-hover hover:text-primary transition-colors"
          >
            All Scholarships
          </Link>
          <Link
            to="/blog"
            className="link link-hover hover:text-primary transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className="link link-hover hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </nav>

        <nav>
          <header className="footer-title text-white opacity-100">Help</header>
          <a className="link link-hover hover:text-primary transition-colors">
            FAQ
          </a>
          <a className="link link-hover hover:text-primary transition-colors">
            Terms of Service
          </a>
          <a className="link link-hover hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a className="link link-hover hover:text-primary transition-colors">
            Cookie Policy
          </a>
        </nav>

        {/* Social Links */}
        <nav>
          <header className="footer-title text-white opacity-100">
            Social
          </header>
          <div className="grid grid-flow-col gap-4">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/auladwd/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
              </svg>
            </a>

            {/* X (Twitter) - Updated Logo Requirement */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/auladwd/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
              </svg>
            </a>
          </div>
        </nav>
      </footer>

      {/* Bottom Copyright Section */}
      <footer className="footer footer-center p-4 bg-indigo-900 text-white border-t border-white">
        <aside>
          <p className="text-sm">
            Copyright © {new Date().getFullYear()} - All right reserved by
            ScholarStream Ltd.
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
