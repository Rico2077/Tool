import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Heart, ShoppingCart, ShoppingBag, Plus, Minus, Trash2, X, ChevronDown, ChevronLeft, Headset, Store, ArrowLeft, Truck, SearchX } from 'lucide-react'
import '@fontsource-variable/vazirmatn'
import './style.css'
import './responsive.css'
import { products, drills, categories, brands, number, findProducts } from './data'
import { Header, Hero, Categories, Promo, Footer, MenuLinks, Location } from './Layout'

function useStored(key, fallback) {
  const [value,setValue] = useState(()=>{
    try {return JSON.parse(localStorage.getItem(key)) ?? fallback}
    catch {return fallback}
  })
  useEffect(()=>{
    try {localStorage.setItem(key,JSON.stringify(value))} catch { /* Storage is optional */ }
  },[key,value])
  return [value,setValue]
}

function Price({value}){
  return <span className="price">{number(value)} <small>تومان</small></span>
}

function Favorite({p,actions}){
  const active=actions.favorites.includes(p.id)
  return <button aria-pressed={active} aria-label={'علاقه‌مندی‌ '+p.name} onClick={()=>actions.toggle(p.id)}
    className={'favorite icon '+(active?'active':'')}><Heart size={20} fill={active?'currentColor':'none'}/></button>
}

function Card({p,actions}){
  return <article className="product">
    <Favorite p={p} actions={actions}/>
    <button className="block w-full text-right" onClick={()=>actions.open(p)}>
      <img loading="lazy" src={p.image} alt=""/>
      <span className="meta"><b>{p.brand || categories[p.tags[0]]}</b> تصویر نمونه</span>
      <h3>{p.name}</h3>
    </button>
    <Price value={p.price}/>
    <div className="card-bottom">
      <button onClick={()=>actions.open(p)}>جزئیات محصول<ChevronLeft size={16}/></button>
      <button className="add" aria-label={'افزودن به سبد خرید '+p.name} onClick={()=>actions.add(p)}><ShoppingCart size={19}/><Plus size={12}/></button>
    </div>
  </article>
}

function Catalog({filter,actions}){
  const [more,setMore]=useState(false)
  const {category,query}=filter
  const filters=useRef(null)
  useEffect(()=>{
    setMore(false)
    const bar=filters.current
    const selected=bar.querySelector('[aria-pressed=true]')
    bar.scrollLeft=selected ? selected.offsetLeft-bar.scrollWidth+(bar.clientWidth+selected.offsetWidth)/2 : 0
  },[category,query])
  const featured=category==='featured'
  const result=query ? findProducts(query) : products.filter(p=>featured?!p.tags.includes('drill'):category==='all'||p.tags.includes(category))
  return <section className="wrap block-space catalog" id="catalog">
    <div className="heading">
      <h2>{query?'نتایج جست‌وجو برای «'+query+'»':featured?'منتخب ابزار صنعتی محمدی':categories[category]}</h2>
      <span className="text-sm text-zinc-600 shrink-0">{number(result.length)} محصول</span>
    </div>
    <div className="filters relative" ref={filters} role="group" aria-label="فیلتر محصولات">
      {['featured',...Object.keys(categories)].map(id=>
        <button key={id} aria-pressed={category===id} onClick={()=>actions.browse(id)}>{id==='featured'?'منتخب':categories[id]}</button>)}
    </div>
    {result.length ? <div className="product-grid">
      {result.slice(0,more?result.length:8).map(p=><Card p={p} key={p.id} actions={actions}/>)}
    </div>:<div className="empty">
      <SearchX size={40}/><p>{query?'نتیجه‌ای برای این جست‌وجو پیدا نشد.':'در این دسته هنوز محصولی ثبت نشده است.'}</p>
      <button className="btn primary" onClick={()=>actions.browse('all')}>مشاهده همه محصولات</button>
    </div>}
    {!more&&result.length>8&&<button className="btn more" onClick={()=>setMore(true)}>نمایش محصولات بیشتر<ChevronDown size={18}/></button>}
  </section>
}

function Overlay({title,close,children,modal}){
  const ref=useRef(null)
  useEffect(()=>{
    const dialog=ref.current
    dialog.showModal()
    document.body.style.overflow='hidden'
    return ()=>{dialog.close();document.body.style.overflow=''}
  },[])
  return <dialog ref={ref} aria-labelledby="dialog-title" className={modal?'detail':'drawer'} onCancel={close}
    onClick={e=>{if(e.target===ref.current)close()}}>
    <div className="panel">
      <div className="panel-title"><h2 id="dialog-title">{title}</h2><button className="icon" aria-label="بستن" onClick={close}><X/></button></div>
      {children}
    </div>
  </dialog>
}

function Detail({p,actions}){
  return <div className="detail-body">
    <figure><img src={p.image} alt=""/><figcaption>تصویر نمونه است و ممکن است با مدل اصلی تفاوت داشته باشد.</figcaption></figure>
    <div>
      <h3>{p.name}</h3>
      {p.brand&&<p>برند <strong>{brands[p.brand]||p.brand}</strong></p>}
      <p>دسته‌بندی <strong>{categories[p.tags[0]]}</strong></p>
      <p><Truck size={19}/>ارسال به سراسر ایران</p>
      <Price value={p.price}/>
      <div className="flex items-center gap-3">
        <button className="btn primary grow" onClick={()=>actions.add(p)}><ShoppingCart size={19}/>افزودن به سبد خرید</button>
        <Favorite p={p} actions={actions}/>
      </div>
    </div>
  </div>
}

function CartList({cart,actions,isCart}){
  const list=products.filter(p=>isCart?cart[p.id]>0:actions.favorites.includes(p.id))
  if(!list.length)return <div className="empty">
    {isCart?<ShoppingBag size={48}/>:<Heart size={48}/>}
    <p>{isCart?'سبد خرید شما خالی است.':'هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.'}</p>
    <button className="btn primary" onClick={()=>actions.browse('all')}>مشاهده محصولات<ArrowLeft size={18}/></button>
  </div>
  return <>
    <div className="overflow-y-auto grow">
      {list.map(p=><div key={p.id} className="line">
        <button onClick={()=>actions.open(p)}><img src={p.image} alt=""/><span>{p.name}<Price value={p.price}/></span></button>
        {isCart?<div className="flex items-center justify-between">
          <div className="quantity">
            <button aria-label="افزایش تعداد" onClick={()=>actions.change(p.id,1)}><Plus size={16}/></button>
            {number(cart[p.id])}
            <button disabled={cart[p.id]===1} aria-label="کاهش تعداد" onClick={()=>actions.change(p.id,-1)}><Minus size={16}/></button>
          </div>
          <button className="icon text-accent" aria-label="حذف از سبد" onClick={()=>actions.change(p.id,-cart[p.id])}><Trash2 size={18}/></button>
        </div>:<div className="flex items-center justify-between">
          <button className="text-link" onClick={()=>actions.add(p)}><ShoppingCart size={18}/>افزودن به سبد خرید</button>
          <Favorite p={p} actions={actions}/>
        </div>}
      </div>)}
    </div>
    {isCart&&<div className="checkout">
      <div aria-live="polite" className="flex justify-between mb-4">جمع سبد خرید<Price value={list.reduce((sum,p)=>sum+cart[p.id]*p.price,0)}/></div>
      <button className="btn w-full bg-steel text-white" disabled>پرداخت آنلاین در نسخه نمایشی غیرفعال است</button>
    </div>}
  </>
}

const titles={cart:'سبد خرید',favorites:'علاقه‌مندی‌ها',menu:'منوی فروشگاه',contact:'تماس با ما'}
function App(){
  const [panel,open]=useState(null)
  const [cart,setCart]=useStored('mohammadi.cart',{})
  const [favorites,setFavorites]=useStored('mohammadi.favorites',[])
  const [filter,setFilter]=useState({category:'featured'})
  const count=Object.values(cart).reduce((total,n)=>total+n,0)
  function change(id,delta){
    setCart(prev=>({...prev,[id]:Math.max(0,(prev[id]||0)+delta)}))
  }
  function browse(category,query=''){
    open(null)
    setFilter({category,query})
    requestAnimationFrame(()=>document.getElementById('catalog').scrollIntoView())
  }
  function search(query){browse(query?'search':'all',query)}
  const actions={open,browse,favorites,change,
    toggle:id=>setFavorites(prev=>prev.includes(id)?prev.filter(val=>val!==id):[...prev,id]),
    add:p=>{change(p.id,1);open('cart')}
  }
  const modal=typeof panel==='object'
  return <>
    <Header {...{open,count,browse,search}} saved={favorites.length}/>
    <main>
      <Hero browse={browse}/>
      <Categories browse={browse}/>
      <section id="drills" className="wrap block-space drills">
        <div className="heading"><h2>دریل‌های شارژی</h2></div>
        <p>انواع دریل و پیچ‌گوشتی شارژی برای مصارف خانگی و حرفه‌ای</p>
        <div className="product-grid">{drills.map(p=><Card key={p.id} p={p} actions={actions}/>)}</div>
      </section>
      <Promo browse={browse}/>
      <Catalog filter={filter} actions={actions}/>
    </main>
    <Footer browse={browse} search={search}/>
    {panel&&<Overlay key={modal?'details':panel} title={modal?'جزئیات محصول':titles[panel]} modal={modal} close={()=>open(null)}>
      {modal&&<Detail p={panel} actions={actions}/>}
      {panel==='menu'&&<div className="overflow-auto">
        <MenuLinks browse={browse}/>
        <a className="menu-link" href="#store" onClick={()=>open(null)}>درباره فروشگاه<Store size={18}/></a>
        <button className="menu-link" onClick={()=>open('contact')}>تماس با ما<Headset size={18}/></button>
      </div>}
      {panel==='contact'&&<div className="overflow-auto"><Location/><p className="flex gap-2 p-6"><Truck/>ارسال به سراسر ایران</p></div>}
      {(panel==='cart'||panel==='favorites')&&<CartList cart={cart} actions={actions} isCart={panel==='cart'}/>}
    </Overlay>}
  </>
}
createRoot(document.getElementById('root')).render(<App/>)

