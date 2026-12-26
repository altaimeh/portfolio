const links = [
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

/** Sticky top bar. The name is hidden on phones, where the hero shows it right below. */
export default function Nav() {
  return (
    <nav aria-label="Main" className="sticky top-0 z-50 bg-ground">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8">
        <a href="#hero" className="hidden py-4 font-bold sm:block">Al-Taimee Hassan</a>
        <ul className="-mx-2 flex w-full justify-between sm:mx-0 sm:w-auto sm:gap-4">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block px-2 py-4 font-semibold underline-offset-4 hover:underline hover:decoration-2">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
