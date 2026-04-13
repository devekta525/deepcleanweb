require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Hub = require('../models/Hub');
const Service = require('../models/Service');
const Partner = require('../models/Partner');

async function run() {
  await connectDB();
  console.log('[seed] clearing existing data…');
  await Promise.all([
    User.deleteMany({}),
    Hub.deleteMany({}),
    Service.deleteMany({}),
    Partner.deleteMany({}),
  ]);

  // Hubs
  const hubs = await Hub.insertMany([
    { name: 'Mumbai Central', city: 'Mumbai', pincodes: ['400001', '400002', '400003'] },
    { name: 'Delhi North', city: 'Delhi', pincodes: ['110001', '110002'] },
    { name: 'Bangalore East', city: 'Bangalore', pincodes: ['560001', '560002'] },
  ]);

  // Services — grouped by category
  const services = await Service.insertMany([
    // Cleaning & Pest Control
    { name: 'Full Home Deep Cleaning', category: 'Cleaning & Pest Control', description: 'End-to-end deep cleaning for your entire home.', price: 2499, durationMinutes: 240 },
    { name: 'Kitchen Deep Cleaning', category: 'Cleaning & Pest Control', description: 'Chimney, cabinets, and floor scrubbed spotless.', price: 999, durationMinutes: 120 },
    { name: 'Bathroom Deep Cleaning', category: 'Cleaning & Pest Control', description: 'Tiles, fittings, and full sanitisation.', price: 699, durationMinutes: 90 },
    { name: 'Sofa Shampooing', category: 'Cleaning & Pest Control', description: 'Stain removal and shampoo treatment.', price: 1299, durationMinutes: 120 },
    { name: 'Carpet Cleaning', category: 'Cleaning & Pest Control', description: 'Hot-water extraction for carpets.', price: 899, durationMinutes: 90 },
    { name: 'Pest Control - General', category: 'Cleaning & Pest Control', description: 'Cockroach, ant, and general pest treatment.', price: 1199, durationMinutes: 90 },

    // Women's Salon & Spa
    { name: 'Haircut & Style (Women)', category: "Women's Salon & Spa", description: 'Haircut with wash and blow-dry.', price: 399, durationMinutes: 60 },
    { name: 'Facial - Basic', category: "Women's Salon & Spa", description: 'Cleanup with cleansing, scrub, massage and mask.', price: 699, durationMinutes: 75 },
    { name: 'Pedicure', category: "Women's Salon & Spa", description: 'Relaxing pedicure with foot massage.', price: 499, durationMinutes: 60 },
    { name: 'Manicure', category: "Women's Salon & Spa", description: 'Nail shaping, cuticle care, and polish.', price: 399, durationMinutes: 45 },
    { name: 'Full Body Waxing', category: "Women's Salon & Spa", description: 'Rica wax for full body.', price: 1299, durationMinutes: 90 },
    { name: 'Body Massage (Women)', category: "Women's Salon & Spa", description: '60-min relaxing body massage.', price: 1499, durationMinutes: 60 },

    // Men's Salon & Massage
    { name: 'Haircut (Men)', category: "Men's Salon & Massage", description: 'Classic men\'s haircut with styling.', price: 249, durationMinutes: 30 },
    { name: 'Shave & Beard Trim', category: "Men's Salon & Massage", description: 'Clean shave and beard shaping.', price: 149, durationMinutes: 30 },
    { name: 'Hair Color (Men)', category: "Men's Salon & Massage", description: 'Ammonia-free global hair color.', price: 599, durationMinutes: 60 },
    { name: 'Face Clean-up (Men)', category: "Men's Salon & Massage", description: 'Deep pore cleansing for men.', price: 399, durationMinutes: 45 },
    { name: 'Head Massage', category: "Men's Salon & Massage", description: 'Relaxing oil head massage.', price: 299, durationMinutes: 30 },
    { name: 'Full Body Massage (Men)', category: "Men's Salon & Massage", description: '60-min deep tissue massage.', price: 1299, durationMinutes: 60 },

    // AC & Appliance Repair
    { name: 'AC Service', category: 'AC & Appliance Repair', description: 'Full AC service with chemical wash.', price: 499, durationMinutes: 60 },
    { name: 'AC Repair', category: 'AC & Appliance Repair', description: 'Diagnostics and repair of any AC issue.', price: 799, durationMinutes: 90 },
    { name: 'Washing Machine Repair', category: 'AC & Appliance Repair', description: 'Front-load and top-load repairs.', price: 399, durationMinutes: 60 },
    { name: 'Refrigerator Repair', category: 'AC & Appliance Repair', description: 'Cooling and compressor issues.', price: 499, durationMinutes: 60 },
    { name: 'Microwave Repair', category: 'AC & Appliance Repair', description: 'All types of microwave repairs.', price: 299, durationMinutes: 45 },

    // Electrician, Plumber, Carpenter
    { name: 'Electrician Visit', category: 'Electrician, Plumber, Carpenter', description: 'Diagnostics and minor electrical repairs.', price: 149, durationMinutes: 30 },
    { name: 'Plumber Visit', category: 'Electrician, Plumber, Carpenter', description: 'Leakage, tap, and drainage issues.', price: 149, durationMinutes: 30 },
    { name: 'Carpenter Visit', category: 'Electrician, Plumber, Carpenter', description: 'Furniture repair and installation.', price: 149, durationMinutes: 30 },
    { name: 'Fan Installation', category: 'Electrician, Plumber, Carpenter', description: 'Ceiling / wall fan installation.', price: 299, durationMinutes: 45 },

    // Home Painting
    { name: 'Full Home Painting', category: 'Home Painting', description: 'Premium interior painting for your entire home.', price: 15000, durationMinutes: 480 },
    { name: 'Single Room Painting', category: 'Home Painting', description: 'Paint one room in your chosen shade.', price: 3500, durationMinutes: 240 },
    { name: 'Waterproofing', category: 'Home Painting', description: 'Wall and ceiling waterproofing treatment.', price: 8000, durationMinutes: 360 },

    // Water Purifier
    { name: 'RO Installation', category: 'Water Purifier', description: 'New RO installation and setup.', price: 1499, durationMinutes: 90 },
    { name: 'RO Service', category: 'Water Purifier', description: 'Full RO service and filter check.', price: 499, durationMinutes: 60 },

    // Smart Locks
    { name: 'Smart Lock Installation', category: 'Smart Locks', description: 'Professional smart lock installation in 60 mins.', price: 2499, durationMinutes: 90 },
  ]);

  // Admin user
  const admin = await User.create({
    mobile: '9999999999',
    name: 'Admin',
    email: 'admin@deepclean.local',
    role: 'admin',
  });

  // Sample partner
  const partnerUser = await User.create({
    mobile: '8888888888',
    name: 'Ravi Kumar',
    role: 'partner',
  });
  await Partner.create({
    userId: partnerUser._id,
    name: 'Ravi Kumar',
    mobile: '8888888888',
    services: services.map((s) => s._id),
    hubId: hubs[0]._id,
    city: 'Mumbai',
    experience: 5,
    pincode: '400001',
    isVerified: true,
    isAvailable: true,
  });

  // Sample user
  await User.create({ mobile: '7777777777', name: 'Test User', role: 'user' });

  console.log('[seed] done.');
  console.log(`[seed] created ${services.length} services across ${new Set(services.map(s => s.category)).size} categories`);
  console.log('[seed] admin mobile: 9999999999');
  console.log('[seed] partner mobile: 8888888888');
  console.log('[seed] user mobile: 7777777777');
  console.log('[seed] test pincodes: 400001, 110001, 560001');
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
