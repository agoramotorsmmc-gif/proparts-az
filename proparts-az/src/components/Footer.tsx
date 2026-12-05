import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 mt-20 border-t border-neutral-800">
      <div className="container-app py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="text-white font-extrabold text-base mb-3">
            PROPARTS<span className="text-red-500">AZ</span>
          </div>
          <p className="text-neutral-500 mb-3">
            Orijinal və keyfiyyətli avtomobil ehtiyat hissələrinin satışı və peşəkar servis dəstəyi.
          </p>
          <p className="text-xs text-neutral-400">
            Ünvan: Xırdalan şəhəri, Heydər Əliyev pr. 55
          </p>
        </div>

        <div>
          <div className="text-white font-medium mb-3">Kateqoriyalar</div>
          <ul className="space-y-2">
            <li><Link href="/catalog?system=Brakes" className="hover:text-red-400">Əyləc sistemi</Link></li>
            <li><Link href="/catalog?system=Suspension" className="hover:text-red-400">Asqı sistemi</Link></li>
            <li><Link href="/catalog?system=Engine" className="hover:text-red-400">Mühərrik hissələri</Link></li>
            <li><Link href="/catalog?system=Electrical" className="hover:text-red-400">Elektrik sistemi</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-white font-medium mb-3">Müştəri xidməti</div>
          <ul className="space-y-2">
            <li>Uyğunluq zəmanəti</li>
            <li>Sürətli çatdırılma</li>
            <li>Topdan və pərakəndə satış</li>
          </ul>
        </div>

        <div>
          <div className="text-white font-medium mb-3">Əlaqə</div>
          <ul className="space-y-2">
            <li>
              <a href="tel:+994993452022" className="text-white font-mono hover:text-red-400">
                099 345 20 22
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/994993452022"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-400"
              >
                WhatsApp ilə yazın
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/propartsaz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-400"
              >
                Instagram: @propartsaz
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-900 py-4 text-center text-xs text-neutral-600">
        &copy; 2026 PROPARTSAZ · proparts.az — Bütün hüquqlar qorunur.
      </div>
    </footer>
  )
}