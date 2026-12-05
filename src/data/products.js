let id = 0
const mk = (type, name, price, original, reviews) => ({ id: ++id, type, name, price, original, reviews })
export const sections = {
  trending: [mk('pend','The Sri Balaji Silver Pendant',1767,2699,4), mk('ring','The Shri Balaji Silver Ring',2277,4110,5), mk('band','The Dual Noir Silver Band Ring',2356,3100,3), mk('ring','The Minimal Silver Ring',1444,1744,4)],
  earrings: [mk('ear','The Luminous Pearl Orbit Earrings',3840), mk('ear','The Pink Cherry Bloom Silver Stud Earrings',929), mk('ear','The Silver Gleam Sparkle Stud Earrings',827), mk('ear','The Serenity Sparkle Silver Earrings',1308)],
  rings: [mk('ring','The Shri Balaji Silver Ring',2277), mk('band','The Dual Noir Silver Band Ring',2356), mk('ring','The Minimal Silver Ring',1444), mk('ring','The Shri Ganesha Grace Silver Ring',2447)],
  necklaces: [mk('neck','The Pink Radiance Necklace Set',6896), mk('neck','The Blooming Sun Silver Necklace Set',3800), mk('neck','The Silver Cascade Necklace Set',5550), mk('neck','The Popsicle Bliss Silver Necklace Set',4660)],
  bracelets: [mk('brac','The Plus Radiance Silver Kada',8560), mk('brac','The Signature Tier Silver Kada',18840), mk('brac','The Spiral Silver Cuff Bracelet',6163), mk('brac','The Moonlit Wings Silver Bracelet',2090)],
}
export const allProducts = Object.values(sections).flat()
export const coupons = [['FLAT10','10% off above ₹2,499'],['LOVE','15% off above ₹3,500'],['FLAT200','₹200 off above ₹1,899'],['FLAT300','₹300 off above ₹2,700']]
export const inr = n => '₹' + n.toLocaleString('en-IN')
