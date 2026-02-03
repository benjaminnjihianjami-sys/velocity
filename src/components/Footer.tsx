import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Velocity</h3>
            <p className="text-slate-400">
              Your trusted partner for quality vehicles and exceptional service.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/inventory" className="text-slate-400 hover:text-white">
                  Inventory
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-slate-400 hover:text-white">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-400">
              <li>123 Auto Drive</li>
              <li>Your City, ST 12345</li>
              <li>(555) 123-4567</li>
              <li>info@velocity.com</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Mon-Fri: 9am - 7pm</li>
              <li>Saturday: 9am - 6pm</li>
              <li>Sunday: 11am - 5pm</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; {currentYear} Velocity. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
