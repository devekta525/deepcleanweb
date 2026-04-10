'use client';
import Link from 'next/link';

// Deterministic gradient based on service name
const GRADS = ['grad-1', 'grad-2', 'grad-3', 'grad-4', 'grad-5', 'grad-6', 'grad-7', 'grad-8'];
function gradFor(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return GRADS[Math.abs(h) % GRADS.length];
}

const ICONS = {
  'Full Home Deep Cleaning': '🏠',
  'Kitchen Deep Cleaning': '🍳',
  'Bathroom Deep Cleaning': '🛁',
  'Sofa Shampooing': '🛋️',
  'Carpet Cleaning': '🧽',
  'Pest Control - General': '🐜',
  'Haircut & Style (Women)': '💇‍♀️',
  'Facial - Basic': '✨',
  'Pedicure': '👣',
  'Manicure': '💅',
  'Full Body Waxing': '🌸',
  'Body Massage (Women)': '💆‍♀️',
  'Haircut (Men)': '💇‍♂️',
  'Shave & Beard Trim': '🪒',
  'Hair Color (Men)': '🎨',
  'Face Clean-up (Men)': '🧴',
  'Head Massage': '💆',
  'Full Body Massage (Men)': '💆‍♂️',
  'AC Service': '❄️',
  'AC Repair': '🔧',
  'Washing Machine Repair': '🫧',
  'Refrigerator Repair': '🧊',
  'Microwave Repair': '📡',
  'Electrician Visit': '⚡',
  'Plumber Visit': '🔩',
  'Carpenter Visit': '🪚',
  'Fan Installation': '🌀',
  'Full Home Painting': '🖌️',
  'Single Room Painting': '🎨',
  'Waterproofing': '☔',
  'RO Installation': '💧',
  'RO Service': '🚰',
  'Smart Lock Installation': '🔒',
};

const CAT_IMGS = {
  'Cleaning & Pest Control': '/images/cleaning.png',
  "Women's Salon & Spa": '/images/salon_women.png',
  "Men's Salon & Massage": '/images/salon_men.png',
  'AC & Appliance Repair': '/images/repair.png',
  'Electrician, Plumber, Carpenter': '/images/tools.png',
  'Home Painting': '/images/painting.png',
  'Water Purifier': '/images/water_purifier.png',
  'Smart Locks': '/images/locks.png',
};

export default function ServiceCard({ service, size = 'md' }) {
  const grad = gradFor(service.name);
  const img = CAT_IMGS[service.category] || '/images/hero.png';
  const w = size === 'lg' ? 'w-72' : 'w-56';
  const h = size === 'lg' ? 'h-44' : 'h-36';

  return (
    <Link
      href={`/services/${service._id}`}
      className={`${w} group shrink-0 snap-start`}
    >
      <div
        className={`${h} relative flex items-center justify-center overflow-hidden rounded-2xl shadow-sm transition-transform group-hover:scale-[1.02]`}
      >
        <img src={img} alt={service.name} className="h-full w-full object-cover" />
        <div className={`absolute inset-0 ${grad} mix-blend-multiply opacity-20`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-2 left-3 right-2 flex items-center justify-between">
          <div className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
            ⏱ {service.durationMinutes}m
          </div>
        </div>
      </div>
      <div className="mt-3 px-1">
        <div className="flex items-center gap-1 text-xs text-yellow-500">
          <span>★ 4.8</span>
          <span className="text-gray-400">(12k+)</span>
        </div>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-brand-600">
          {service.name}
        </h3>
        <div className="mt-1 text-sm font-bold text-gray-900">₹{service.price}</div>
      </div>
    </Link>
  );
}
