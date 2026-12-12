import './App.css'
import logo from './assets/logo2.png'
import instagram from './assets/insta.png'
import facebook from './assets/facebook.webp'
import google from './assets/goggle.webp'
import website from './assets/website.png'
import whastapp from './assets/whatsapp.webp'

const socialLinks = [
  {
    name: 'Instagram',
    detail: 'Follow our latest pieces',
    href: 'https://www.instagram.com/parni_jewellers/',
    icon: instagram,
  },
  {
    name: 'Facebook',
    detail: 'Find us on Facebook',
    href: 'https://www.facebook.com/profile.php?id=61593795282916',
    icon: facebook,
  },
  {
    name: 'Google',
    detail: 'View us on Google',
    href: 'https://share.google/nmoWTEZbQmrQtEk4g',
    icon: google,
  },
  {
    name: 'Website',
    detail: 'Explore Parni Jewellers',
    href: 'https://parnijewellers.com/',
    icon: website,
  },
  {
    name: 'Whatsapp',
    detail: 'Chat On Whatsapp',
    href: 'https://wa.me/919175164016',
    icon: whastapp,
  },
]

function downloadContact() {
  const vCard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Parni Jewellers',
    'ORG:Parni Jewellers',
    'TEL;TYPE=CELL:+919175164016',
    'URL:https://parnijewellers.com/',
    'X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/parni_jewellers/',
    'X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/profile.php?id=61593795282916',
    'X-SOCIALPROFILE;TYPE=whatsapp:https://wa.me/919175164016',
    'END:VCARD',
  ].join('\r\n')
  const file = new Blob([vCard], { type: 'text/vcard;charset=utf-8' })
  const fileUrl = URL.createObjectURL(file)
  const downloadLink = document.createElement('a')

  downloadLink.href = fileUrl
  downloadLink.download = 'parni-jewellers.vcf'
  document.body.append(downloadLink)
  downloadLink.click()
  downloadLink.remove()
  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000)
}

function App() {
  return (
    <main className="page-shell">
      <article className="business-card" aria-label="Parni Jewellers digital business card">
        <header className="card-header">
          <div className="header-decoration header-decoration-left" aria-hidden="true" />
          <div className="header-decoration header-decoration-right" aria-hidden="true" />
          <span className="eyebrow">A touch of timeless</span>
          <img className="brand-logo" src={logo} alt="Parni" />
          <span className="brand-type">Crafting Elegance, Defining Luxury</span>
          <span className="header-rule" aria-hidden="true">
            <span />
          </span>
          <p>Jewellery for life’s most beautiful moments.</p>
        </header>

        <section className="card-content" aria-labelledby="connect-title">
          <div className="section-heading">
            <span className="section-kicker">STAY IN TOUCH</span>
            <h1 id="connect-title">Let’s connect</h1>
            <p>Find us, follow along, and discover something special.</p>
          </div>

          <nav className="social-links" aria-label="Parni Jewellers links">
            {socialLinks.map(({ name, detail, href, icon }) => (
              <a
                className="social-link"
                href={href}
                key={name}
                target="_blank"
                rel="noreferrer"
              >
                <span className="social-icon">
                  <img src={icon} alt="" />
                </span>
                <span className="social-copy">
                  <span className="social-name">{name}</span>
                  <span className="social-detail">{detail}</span>
                </span>
                <svg
                  className="link-arrow"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path d="M5 10h10M10 5l5 5-5 5" />
                </svg>
              </a>
            ))}
          </nav>

          <div className="card-divider" aria-hidden="true">
            <span />
          </div>

          <button className="save-contact" onClick={downloadContact} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M12 3.75v10.5m0 0 4-4m-4 4-4-4M4.75 15.5v3.75h14.5V15.5" />
            </svg>
            <span>Save contact</span>
          </button>
          <p className="contact-note">Add Parni Jewellers to your contacts</p>
        </section>

        <footer className="card-footer">
          <span>PARŅI JEWELLERS</span>
          <span>Made to be treasured</span>
        </footer>
      </article>
      <p className="page-note">A little something beautiful, wherever you go.</p>
    </main>
  )
}

export default App
