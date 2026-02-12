import React from 'react'

interface FooterProps {
  links?: Array<{ label: string; href: string }>
}

export const Footer: React.FC<FooterProps> = ({ links }) => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gryffindor-900 border-t border-hufflepuff-500 mt-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-hufflepuff-400 to-gryffindor-600 flex items-center justify-center border-2 border-parchment-100">
                <span className="text-gryffindor-900 font-serif font-bold">🎬</span>
              </div>
              <span className="font-serif font-semibold text-hufflepuff-400">FilmQuest</span>
            </div>
            <p className="text-parchment-200 text-sm">
              Discover filming locations and recreate iconic scenes.
            </p>
          </div>

          {/* Links Section */}
          {links && links.length > 0 && (
            <div>
              <h4 className="font-serif font-semibold text-hufflepuff-400 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-parchment-200 hover:text-hufflepuff-400 text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Social Section */}
          <div>
            <h4 className="font-serif font-semibold text-hufflepuff-400 mb-4">
              Connect
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-parchment-200 hover:text-hufflepuff-400 text-sm transition-colors">Instagram</a></li>
              <li><a href="#" className="text-parchment-200 hover:text-hufflepuff-400 text-sm transition-colors">Twitter</a></li>
              <li><a href="#" className="text-parchment-200 hover:text-hufflepuff-400 text-sm transition-colors">Email</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-hufflepuff-500 pt-8">
          <p className="text-center text-parchment-300 text-sm">
            © {currentYear} FilmQuest. Built with React, Vite, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
