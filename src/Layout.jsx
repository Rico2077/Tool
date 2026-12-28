import { useState, useRef, useEffect } from 'react'
import { Truck, Store, MapPin, Search, ShoppingCart, Heart, Menu, X, ChevronDown, ChevronLeft, Headset, ArrowLeft, ArrowUp, ArrowUpLeft, Layers3, Navigation, BatteryCharging } from 'lucide-react'
import { asset, categories, tiles, address, directions, number, brands, findProducts } from './data'

function Logo(){
  return <a href="#home" className="logo">
    <img width="72" height="44" src={asset('mark.svg')} alt="" />
    <span>ابزار صنعتی محمدی<small dir="ltr">MOHAMMADI TOOLS</small></span>
  </a>
}

export function MenuLinks({browse}){
  return Object.entries(categories).map(([id,label])=>
    <button className="menu-link" key={id} onClick={()=>browse(id)}>{label}<ChevronLeft size={16}/></button>)
}

export function Header({open, count, saved, browse, search}){
  const [dropdown,setDropdown]=useState(null)
  const [query,setQuery]=useState('')
  const ref=useRef(null)
  const results=findProducts(query)
  function close(){setDropdown(null)}
  useEffect(()=>{
    function outside(e){if(!ref.current?.contains(e.target)) close()}
    document.addEventListener('pointerdown',outside)
    document.addEventListener('focusin',outside)
    return ()=>{
      document.removeEventListener('pointerdown',outside)
      document.removeEventListener('focusin',outside)
    }
  },[])
  function go(id){close();setQuery('');browse(id)}
  function show(panel){close();open(panel)}
  return <header className="relative z-10 text-white bg-ink" onKeyDown={e=>{if(e.key==='Escape')close()}}>
    <div className="utility"><div className="wrap flex items-center">
      <span><Truck/>ارسال به سراسر ایران</span>
      <span><Store/>امکان خرید حضوری</span>
      <a href="#store" className="mr-auto"><MapPin/>فروشگاه حسن‌آباد تهران</a>
    </div></div>
    <div className="mast wrap">
      <button className="mobile-only icon" aria-label="باز کردن منو" onClick={()=>show('menu')}><Menu/></button>
      <Logo/>
      <form className="search" role="search" ref={dropdown==='search'?ref:null}
        onSubmit={e=>{e.preventDefault();close();search(query.trim());setQuery('');e.currentTarget.querySelector('input').blur()}}>
        <button aria-label="جست‌وجو"><Search size={22}/></button>
        <input aria-label="جست‌وجوی محصولات" autoComplete="off" placeholder="جستجو در محصولات، برندها و دسته‌بندی‌ها..."
          value={query} onFocus={()=>setDropdown('search')} onClick={()=>setDropdown('search')} onChange={e=>{setQuery(e.target.value);setDropdown('search')}} />
        {query && <button type="button" aria-label="پاک کردن جست‌وجو" onClick={()=>setQuery('')}><X size={18}/></button>}
        {dropdown==='search'&&query.trim()&&<div className="pop search-results">
          {results.slice(0,4).map(p=><button type="button" key={p.id} onClick={()=>{setQuery('');show(p)}}>
            <img src={p.image} width="46" alt=""/><span>{p.name}</span><ChevronLeft className="mr-auto" size={16}/>
          </button>)}
          {results.length?<button className="text-accent font-bold">مشاهده همه نتایج ({number(results.length)})<ArrowLeft size={16}/></button>:<p className="p-5">محصولی با این مشخصات پیدا نشد.</p>}
        </div>}
      </form>
      <div className="actions flex items-center">
        <a href="#store" className="icon store-link" aria-label="اطلاعات فروشگاه" title="اطلاعات فروشگاه"><Store/></a>
        <button className="icon relative" aria-label="علاقه‌مندی‌ها" title="علاقه‌مندی‌ها" onClick={()=>show('favorites')}><Heart/>{saved>0&&<b>{number(saved)}</b>}</button>
        <button className="cart-button" aria-label={'سبد خرید، '+number(count)+' کالا'} onClick={()=>show('cart')}><span className="relative"><ShoppingCart/><b>{number(count)}</b></span><span>سبد خرید</span></button>
      </div>
    </div>
    <nav aria-label="دسترسی سریع" className="desktop-nav bg-coal">
      <div className="wrap flex items-center justify-between">
        <div className="relative" ref={dropdown==='nav'?ref:null}>
          <button className="nav-trigger" aria-expanded={dropdown==='nav'} onClick={()=>setDropdown(dropdown==='nav'?null:'nav')}>
            <Menu size={20}/>همه محصولات<ChevronDown size={16}/>
          </button>
          {dropdown==='nav'&&<div className="pop nav-list"><MenuLinks browse={go}/></div>}
        </div>
        {Object.keys(categories).slice(1,7).map(id=><button key={id} onClick={()=>go(id)}>{categories[id]}</button>)}
        <a href="#store">درباره فروشگاه</a>
        <button onClick={()=>show('contact')}><Headset size={18}/>تماس با ما</button>
      </div>
    </nav>
  </header>
}

const services=[[Truck,'ارسال به سراسر ایران'],[Store,'امکان خرید حضوری'],[Layers3,'تنوع برند و محصولات'],[Headset,'مشاوره خرید ابزار']]
export function Hero({browse}){
  return <>
    <section className="hero cinematic">
      <picture><source media="(max-width: 700px)" srcSet={asset('hero-sm.webp')}/><img src={asset('hero.webp')} alt="" fetchpriority="high"/></picture>
      <div className="wrap relative">
        <div className="copy">
          <div className="eyebrow"><i/>ابزار حرفه‌ای برای حرفه‌ای‌ها</div>
          <h1>قدرت در <em>دستان شماست.</em></h1>
          <p>انواع ابزار صنعتی، برقی و شارژی از برندهای معتبر، با امکان خرید حضوری و ارسال به سراسر ایران.</p>
          <div className="hero-links flex">
            <button className="btn primary" onClick={()=>browse('all')}>مشاهده محصولات<ArrowLeft size={20}/></button>
            <button className="btn outline-btn" onClick={()=>browse('cordless')}><BatteryCharging size={21}/>مشاهده ابزار شارژی</button>
          </div>
        </div>
      </div>
    </section>
    <ul className="services wrap">{services.map(([Icon,text])=><li key={text}><Icon/>{text}</li>)}</ul>
  </>
}

export function Categories({browse}){
  return <section className="categories wrap block-space">
    <div className="heading"><h2>ابزار مورد نیازتان را پیدا کنید</h2>
      <button className="text-link" onClick={()=>browse('all')}>همه محصولات<ArrowLeft size={18}/></button>
    </div>
    <div className="tiles">{tiles.map((id,i)=><button key={id} onClick={()=>browse(id)}>
      <img src={asset('categories'+i+'.webp')} loading="lazy" alt=""/>
      <span>{id==='drill'?'دریل و پیچ‌گوشتی شارژی':id==='wash'?'کارواش':categories[id]}</span>
    </button>)}</div>
  </section>
}

export function Promo({browse}){
  return <section className="cinematic promo">
    <picture><source media="(max-width: 700px)" srcSet={asset('promo-sm.webp')}/><img loading="lazy" src={asset('promo.webp')} alt=""/></picture>
    <div className="wrap relative">
      <div className="copy">
        <h2>آزادی عمل، <em>بدون محدودیت کابل</em></h2>
        <p>مجموعه‌ای از ابزارهای شارژی برای انجام کارهای سبک و حرفه‌ای.</p>
        <button className="btn primary" onClick={()=>browse('cordless')}>مشاهده ابزارهای شارژی<ArrowLeft size={18}/></button>
      </div>
    </div>
  </section>
}

export function Location(){
  return <div className="location">
    <MapPin size={30} className="text-accent"/>
    <h3>نشانی فروشگاه</h3>
    <address>{address}</address>
    <a target="_blank" rel="noopener noreferrer" className="btn primary" href={directions}><Navigation size={17}/>مسیریابی روی نقشه<ArrowUpLeft size={17}/></a>
  </div>
}
export function Footer({browse,search}){
  return <>
    <section className="brands wrap block-space">
      <h2>برندهای موجود در فروشگاه</h2>
      <div dir="ltr">{Object.keys(brands).map(b=><button key={b} onClick={()=>search(b)}>{b}</button>)}</div>
    </section>
    <section id="store" className="bg-white">
      <div className="store wrap block-space">
        <div><h2>خرید حضوری در قلب بازار ابزار تهران</h2>
          <p>برای مشاهده و خرید حضوری محصولات می‌توانید به فروشگاه ما در محدوده حسن‌آباد تهران مراجعه کنید. امکان ارسال محصولات به سراسر ایران نیز فراهم است.</p>
          <span className="flex items-center gap-3 font-bold"><Truck className="text-accent"/>ارسال به سراسر ایران</span>
        </div>
        <Location/>
      </div>
    </section>
    <footer className="bg-ink text-white"><div className="wrap">
      <div className="footer-grid">
        <div><Logo/><p>فروش انواع ابزار صنعتی، برقی و شارژی در بازار ابزار حسن‌آباد تهران، با امکان خرید حضوری و ارسال به سراسر ایران.</p></div>
        <div><h3>دسته‌بندی محصولات</h3><div className="grid grid-cols-2 gap-3">{Object.keys(categories).slice(1,7).map(id=><button className="text-right" key={id} onClick={()=>browse(id)}>{categories[id]}</button>)}</div></div>
        <div><h3>اطلاعات فروشگاه</h3><address>{address}</address><a className="text-link mt-4" href={directions} target="_blank" rel="noopener noreferrer">مشاهده روی نقشه<ArrowUpLeft size={16}/></a></div>
      </div>
      <div className="copyright">© تمامی حقوق برای ابزار صنعتی محمدی محفوظ است.<a href="#home" className="icon" aria-label="بازگشت به بالای صفحه"><ArrowUp size={18}/></a></div>
    </div></footer>
  </>
}
