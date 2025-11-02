const bcrypt = require('bcryptjs');

const demo = {
  users: [],
  districts: [
    { id: 'd1', name: 'Demo District', description: 'Demo district', coverImageUrl: '' },
  ],
  attractions: [
    { id: 'a1', name: 'Demo Attraction', description: 'Demo attraction', district: 'd1', budgetMin: 100, budgetMax: 500, avgRating: 4.5 },
  ],
};

async function createUser({ name, email, password }) {
  const existing = demo.users.find((u) => u.email === email);
  if (existing) return null;
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: `u${demo.users.length + 1}`, name, email, passwordHash, favorites: [], visited: [] };
  demo.users.push(user);
  return user;
}

function findUserByEmail(email) {
  return demo.users.find((u) => u.email === email) || null;
}

function findUserById(id) {
  return demo.users.find((u) => u.id === id) || null;
}

function listDistricts() {
  return demo.districts.map((d) => ({ ...d }));
}

function findDistrictById(id) {
  return demo.districts.find((d) => d.id === id) || null;
}

function listAttractions(filter = {}, sortBy = { avgRating: -1 }) {
  let items = demo.attractions.map((a) => ({ ...a }));
  if (filter.district) items = items.filter((a) => a.district === filter.district);
  const [key, dir] = Object.entries(sortBy)[0] || ['avgRating', -1];
  items.sort((a, b) => (a[key] === b[key] ? 0 : a[key] > b[key] ? dir : -dir));
  return items.map((a) => ({ ...a, district: findDistrictById(a.district) }));
}

function findAttractionById(id) {
  const a = demo.attractions.find((x) => x.id === id) || null;
  if (!a) return null;
  return { ...a, district: findDistrictById(a.district) };
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  listDistricts,
  findDistrictById,
  listAttractions,
  findAttractionById,
};
