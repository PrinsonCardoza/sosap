import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import QRCode from 'qrcode';
import { Mail, MapPin, Phone, Smartphone } from 'lucide-react';

const LOCATIONS = [
  {
    name: 'Al Jubail',
    coords: [27.0112, 49.6583],
    description: 'Head Office — P.O. Box 2024, Al Jubail 31951, Eastern Province',
  },
  {
    name: 'Dammam',
    coords: [26.4207, 50.0888],
    description: 'Regional Operations — Dammam, Eastern Province',
  },
];

function createCustomPinIcon(label) {
  return L.divIcon({
    className: 'sos-leaflet-marker',
    iconSize: [140, 38],
    iconAnchor: [14, 34],
    popupAnchor: [0, -32],
    html: `
      <div style="display:flex;align-items:center;gap:6px;pointer-events:auto;">
        <svg width="26" height="34" viewBox="0 0 26 34" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 4px rgba(9,43,80,0.35));flex-shrink:0;">
          <path d="M13 0C5.82 0 0 5.82 0 13C0 22.75 13 34 13 34C13 34 26 22.75 26 13C26 5.82 20.18 0 13 0Z" fill="#E51E32"/>
          <circle cx="13" cy="12.5" r="4.6" fill="#FFFFFF"/>
        </svg>
        <span style="background:#FFFFFF;color:#092B50;font-family:Poppins,sans-serif;font-weight:700;font-size:12px;line-height:1;padding:5px 10px;border-radius:6px;box-shadow:0 2px 8px rgba(9,43,80,0.18);white-space:nowrap;">
          ${label}
        </span>
      </div>
    `,
  });
}

export default function ContactInfoAndMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  // Generate QR code encoding SOS contact vCard
  useEffect(() => {
    const vCard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'ORG:Saudi Oil Solutions',
      'TEL;TYPE=WORK,VOICE:+966133613448',
      'TEL;TYPE=CELL:+966596169139',
      'EMAIL:info@saudioilsolutions.com',
      'ADR;TYPE=WORK:;;P.O. Box 2024;Al Jubail;Eastern Province;31951;Kingdom of Saudi Arabia',
      'END:VCARD',
    ].join('\n');

    QRCode.toDataURL(vCard, {
      width: 140,
      margin: 1,
      color: {
        dark: '#092B50',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrCodeUrl(url))
      .catch(() => {});
  }, []);

  // Initialize interactive Leaflet OpenStreetMap
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return undefined;

    const map = L.map(mapContainerRef.current, {
      center: [26.71, 49.84],
      zoom: 9,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    LOCATIONS.forEach((loc) => {
      L.marker(loc.coords, {
        icon: createCustomPinIcon(loc.name),
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:Poppins,sans-serif;font-size:12px;color:#092B50;">
            <strong style="display:block;margin-bottom:2px;">${loc.name}</strong>
            <span>${loc.description}</span>
          </div>`
        );
    });

    mapInstanceRef.current = map;

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <section
      className="relative z-10 -mt-8 sm:-mt-10"
      aria-label="Contact Information and Locations"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[44fr_56fr]">
          {/* LEFT CARD – Connect With Us */}
          <div className="flex flex-col rounded-xl bg-[#092B50] p-6 text-white shadow-[0_10px_30px_rgba(9,43,80,0.14)] sm:p-7">
            {/* Header + Upper-Right QR Code */}
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
              <h2 className="pt-1 text-[20px] font-bold leading-snug text-white sm:text-[22px]">
                Connect With Us
              </h2>

              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white p-1 shadow-sm sm:h-16 sm:w-16">
                {qrCodeUrl ? (
                  <img
                    src={qrCodeUrl}
                    alt="QR Code for Saudi Oil Solutions contact details"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="h-full w-full animate-pulse rounded bg-slate-200" />
                )}
              </div>
            </div>

            {/* Contact Details List */}
            <div className="mt-5 flex flex-1 flex-col justify-between gap-5">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E51E32] text-white shadow-sm">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/95">
                    ADDRESS
                  </p>
                  <address className="mt-0.5 not-italic text-[13px] leading-[1.55] text-white/90 sm:text-[13.5px]">
                    P.O. Box 2024, Al Jubail 31951
                    <br />
                    Eastern Province,
                    <br />
                    Kingdom of Saudi Arabia
                  </address>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E51E32] text-white shadow-sm">
                  <Phone className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/95">
                    PHONE
                  </p>
                  <a
                    href="tel:+966133613448"
                    className="mt-0.5 inline-block text-[13px] text-white/90 transition-colors hover:text-white sm:text-[13.5px]"
                  >
                    +966 13 361 3448
                  </a>
                </div>
              </div>

              {/* Mobile */}
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E51E32] text-white shadow-sm">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/95">
                    MOBILE
                  </p>
                  <a
                    href="tel:+966596169139"
                    className="mt-0.5 inline-block text-[13px] text-white/90 transition-colors hover:text-white sm:text-[13.5px]"
                  >
                    +966 59 616 9139
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E51E32] text-white shadow-sm">
                  <Mail className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/95">
                    EMAIL
                  </p>
                  <a
                    href="mailto:info@saudioilsolutions.com"
                    className="mt-0.5 inline-block break-all text-[13px] text-white/90 transition-colors hover:text-white sm:text-[13.5px]"
                  >
                    info@saudioilsolutions.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CARD – Our Locations */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_10px_30px_rgba(9,43,80,0.1)]">
            <div className="bg-[#092B50] px-6 py-4 sm:px-7">
              <h2 className="text-[20px] font-bold leading-snug text-white sm:text-[22px]">
                Our Locations
              </h2>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-b-xl">
              <div
                ref={mapContainerRef}
                className="h-[310px] w-full sm:h-[340px] lg:h-full lg:min-h-[340px]"
                aria-label="Interactive OpenStreetMap showing Al Jubail and Dammam in Eastern Province, Saudi Arabia"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
