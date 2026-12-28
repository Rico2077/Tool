export const address = 'تهران، میدان حسن‌آباد، خیابان وحدت اسلامی، روبروی پارک شهر، نبش پاساژ ابزار صنعت، پلاک ۱۰۲۰، ابزار مهدی'
export const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)
export const categories = {
  all:'همه محصولات', cordless:'ابزار شارژی', drill:'دریل و پیچ‌گوشتی', power:'ابزار برقی',
  cut:'ابزار برش', wash:'کارواش و شست‌وشو', weld:'ابزار جوشکاری', air:'کمپرسور باد', measure:'ابزار اندازه‌گیری'
}
export const tiles = ['drill','power','cut','wash','weld','air']
export const brands = {ANCHOR:'آنکور', VIVAREX:'ویوارکس', STRONG:'استرانگ', BOSCH:'بوش', PM:'پی‌ام'}
const items = [
  ['دریل شارژی ویوارکس',2890000,'VIVAREX'],
  ['دریل شارژی ۱۲ ولت آنکور',6250000,'ANCHOR'],
  ['دریل شارژی ۱۶ ولت ویوارکس',7250000,'VIVAREX'],
  ['دریل شارژی ۲۰ ولت آنکور',8200000,'ANCHOR'],
  ['دریل شارژی ۲۰ ولت ویوارکس',8600000,'VIVAREX'],
  ['دریل شارژی لاموجیانگ',6950000,'لاموجیانگ'],
  ['بکس ۱۰۰۰ نیوتن آنکور',25900000,'ANCHOR',['power']],
  ['عینک جوشکاری اتومات استرانگ',1950000,'STRONG',['weld']],
  ['گردبر شارژی آنکور',10900000,'ANCHOR',['cut','cordless']],
  ['کارواش شارژی ۷۵ بار استرانگ',18900000,'STRONG',['wash','cordless']],
  ['اره بنزینی ویوارکس',21000000,'VIVAREX',['cut']],
  ['فرز مینیاتوری ویوارکس ۲۱۸ پارچه',10600000,'VIVAREX',['power']],
  ['کارواش دینامی پی‌ام',22000000,'PM',['wash','power']],
  ['شیارزن و کاشی‌بر استرانگ',8900000,'STRONG',['cut','power']],
  ['اورفرز بزرگ پی‌ام',18850000,'PM',['power']],
  ['اره عمودبر چکشی',10950000,'',['cut','power']],
  ['قیچی ورق‌بر بوش اصلی',49500000,'BOSCH',['cut']],
  ['متر لیزری',3800000,'',['measure']]
]
// In the optional single-file demo these paths resolve to embedded images.
export const asset = name => window.demoImages?.[name] ?? './' + name
export const products = items.map(([name,price,brand,tags=['drill','cordless']],id)=>({
  id,name,price,brand,tags,
  image:asset(['drills','industry','tools'][Math.floor(id/6)]+id%6+'.webp')
}))
export const drills = products.filter(p=>p.tags.includes('drill'))
export const number = new Intl.NumberFormat('fa-IR').format
const normalize = str => str.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک')
  .replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
  .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s\u200c-]/g,'')
export function findProducts(query) {
  const tokens = query.trim().split(/\s+/).map(normalize)
  return products.filter(p=>{
    const text=normalize([p.name,p.brand,...p.tags.map(t=>categories[t])].join(' '))
    return tokens.every(word=>text.includes(word))
  })
}
