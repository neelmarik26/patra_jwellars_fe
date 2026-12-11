import { useEffect, useState } from "react";

type Page = "home" | "gold" | "silver" | "product" | "about" | "contact" | "rates";

const goldProducts = [
  { name: "Heritage Temple Necklace", purity: "22K Gold", weight: "Weight on request", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=85" },
  { name: "Classic Filigree Jhumkas", purity: "22K Gold", weight: "Weight on request", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85" },
  { name: "Sculpted Gold Bangle", purity: "22K Gold", weight: "Weight on request", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85" },
  { name: "Celestial Diamond Ring", purity: "18K Gold", weight: "Weight on request", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85" },
];

const silverProducts = [
  { name: "Artisan Silver Anklet", purity: "925 Silver", weight: "Weight on request", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85" },
  { name: "Moonlight Silver Ring", purity: "925 Silver", weight: "Weight on request", image: "https://images.unsplash.com/photo-1603561596112-db1d61699c9a?auto=format&fit=crop&w=900&q=85" },
  { name: "Classic Silver Chain", purity: "925 Silver", weight: "Weight on request", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85" },
  { name: "Handcrafted Kada", purity: "925 Silver", weight: "Weight on request", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85" },
];

const categories = [
  { name: "Gold Necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85" },
  { name: "Gold Rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85" },
  { name: "Gold Earrings", image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=85" },
  { name: "Gold Bangles", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85" },
  { name: "Silver Jewellery", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85" },
  { name: "Wedding Collection", image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=85" },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    bag: <><path d="M6 8h12l1 13H5L6 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Zm-3-10 2 2 4-4" />,
    diamond: <path d="m3 9 4-5h10l4 5-9 12L3 9Zm0 0h18M7 4l5 17 5-17" />,
    refresh: <><path d="M20 7h-5V2" /><path d="M20 7a8 8 0 1 0 1 7" /></>,
    truck: <><path d="M3 5h11v12H3zM14 9h4l3 3v5h-7z" /><circle cx="7" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></>,
    whatsapp: <><path d="M21 11.5A8.5 8.5 0 0 1 8.4 19L3 21l2-5.2A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8 8c.5 3 2.5 5 5.5 6l1.5-1.5" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <button className="brand" onClick={() => navigateTo("home")} aria-label="Go to homepage">
    <span className={inverse ? "brand-mark inverse" : "brand-mark"}>A</span>
    <span><b className={inverse ? "text-white" : ""}>YOUR BRAND</b><small>FINE JEWELS</small></span>
  </button>;
}

let globalNavigate: ((page: Page) => void) | null = null;
function navigateTo(page: Page) { globalNavigate?.(page); }

function Header({ current }: { current: Page }) {
  const [open, setOpen] = useState(false);
  const links: { label: string; page: Page }[] = [
    { label: "Gold", page: "gold" }, { label: "Silver", page: "silver" },
    { label: "Wedding", page: "home" }, { label: "Collections", page: "home" },
    { label: "Gold Rates", page: "rates" }, { label: "Our Story", page: "about" },
  ];
  return <>
    <div className="announcement"><span>Complimentary insured shipping on all orders</span><span className="announcement-secondary">BIS Hallmarked Jewellery &nbsp;·&nbsp; Lifetime Exchange*</span><button onClick={() => navigateTo("contact")}>Visit our boutique <Icon name="arrow" size={15} /></button></div>
    <header>
      <div className="header-main shell">
        <button className="mobile-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
        <Brand />
        <div className="search"><Icon name="search" size={18} /><input aria-label="Search jewellery" placeholder="Search jewellery, collections..." /><kbd>⌘ K</kbd></div>
        <div className="header-actions">
          <button aria-label="Account"><Icon name="user" /><span>Account</span></button>
          <button aria-label="Wishlist"><Icon name="heart" /><span>Wishlist</span></button>
          <button aria-label="Shopping bag" className="bag"><Icon name="bag" /><i>0</i><span>Bag</span></button>
        </div>
      </div>
      <nav className="desktop-nav">
        {links.map((link) => <button key={link.label} className={current === link.page ? "active" : ""} onClick={() => navigateTo(link.page)}>{link.label}</button>)}
        <button onClick={() => navigateTo("contact")}>Contact</button>
      </nav>
    </header>
    {open && <div className="mobile-drawer">
      <div className="drawer-head"><Brand /><button onClick={() => setOpen(false)}><Icon name="close" /></button></div>
      <div className="drawer-search search"><Icon name="search" /><input placeholder="Search jewellery..." /></div>
      <nav>{links.map((link) => <button key={link.label} onClick={() => { navigateTo(link.page); setOpen(false); }}>{link.label}<Icon name="chevron" /></button>)}<button onClick={() => { navigateTo("contact"); setOpen(false); }}>Contact<Icon name="chevron" /></button></nav>
      <p>Need assistance?</p><a href="tel:0000000000">[Phone number]</a>
    </div>}
  </>;
}

function Footer() {
  return <footer>
    <div className="footer-main shell">
      <div className="footer-brand"><Brand inverse /><p>Celebrating Indian craftsmanship through heirloom jewellery, thoughtfully created for life’s most treasured moments.</p><div className="socials"><button>ig</button><button>f</button><button>p</button></div></div>
      <div><h4>Explore</h4><button onClick={() => navigateTo("gold")}>Gold Jewellery</button><button onClick={() => navigateTo("silver")}>Silver Jewellery</button><button>Wedding Collection</button><button>New Arrivals</button></div>
      <div><h4>Customer care</h4><button>Shipping & Returns</button><button>Jewellery Care</button><button>Size Guide</button><button>FAQs</button></div>
      <div><h4>Visit us</h4><p>[Editable shop address]<br />[City, State — PIN]</p><p>[Phone number]<br />[Email address]</p><button onClick={() => navigateTo("contact")} className="footer-link">Get directions <Icon name="arrow" size={15} /></button></div>
    </div>
    <div className="footer-bottom shell"><span>© [Year] [Business Name]. All rights reserved.</span><span>Privacy &nbsp; Terms &nbsp; Accessibility</span><span>BIS Hallmarked · Secure Payments</span></div>
  </footer>;
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-title"><span>{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function RateStrip() {
  const rates = [{ label: "24K Gold", purity: "999", tone: "gold" }, { label: "22K Gold", purity: "916", tone: "gold" }, { label: "18K Gold", purity: "750", tone: "gold" }, { label: "Silver", purity: "999", tone: "silver" }];
  return <section className="rates-section">
    <div className="shell">
      <div className="rates-heading"><div><span>Today’s indicative rates</span><h2>Precious metal prices</h2></div><div className="updated"><Icon name="refresh" size={15} /> Last updated: [DD MMM, HH:MM]</div></div>
      <div className="rate-grid">{rates.map((rate) => <div className="rate-card" key={rate.label}><i className={rate.tone}></i><div><span>{rate.label}</span><small>{rate.purity} purity</small></div><strong>₹ [Rate]</strong><em>per gram*</em></div>)}</div>
      <div className="rate-foot"><small>*Indicative market rates only. Final jewellery price may vary.</small><button onClick={() => navigateTo("rates")}>View detailed rates <Icon name="arrow" size={15} /></button></div>
    </div>
  </section>;
}

function ProductCard({ product, badge, onOpen }: { product: typeof goldProducts[0]; badge?: string; onOpen?: () => void }) {
  return <article className="product-card">
    <div className="product-image">{badge && <span>{badge}</span>}<img src={product.image} alt={product.name} /><button className="wish" aria-label={`Save ${product.name}`}><Icon name="heart" size={18} /></button><button className="quick" onClick={onOpen}>Quick view</button></div>
    <div className="product-info"><small>{product.purity}</small><h3>{product.name}</h3><p>{product.weight}</p><div><strong>Price on request</strong><button onClick={onOpen} aria-label={`View ${product.name}`}><Icon name="arrow" size={17} /></button></div></div>
  </article>;
}

function HomePage() {
  return <main>
    <section className="hero">
      <img src="/assets/jewellery-hero.png" alt="Indian woman wearing an intricate handcrafted gold necklace" />
      <div className="hero-shade"></div><div className="hero-content shell"><span>THE HEIRLOOM EDIT</span><h1>Timeless Elegance,<br /><em>Crafted for Generations</em></h1><p>Discover jewellery rooted in Indian artistry, designed to become part of your story.</p><div><button className="btn gold" onClick={() => navigateTo("gold")}>Shop Gold <Icon name="arrow" size={17} /></button><button className="btn outline-light" onClick={() => navigateTo("silver")}>Shop Silver</button></div></div>
      <div className="hero-note"><span>01</span><i></i><span>03</span></div>
    </section>
    <RateStrip />
    <section className="section shell">
      <SectionTitle eyebrow="Discover your signature" title="Jewellery for every chapter" copy="From everyday treasures to once-in-a-lifetime heirlooms." />
      <div className="category-grid">{categories.map((category, index) => <button className={`category-card category-${index + 1}`} key={category.name} onClick={() => navigateTo(category.name.includes("Silver") ? "silver" : "gold")}><img src={category.image} alt={category.name} /><span><b>{category.name}</b><small>Explore collection <Icon name="arrow" size={14} /></small></span></button>)}</div>
    </section>
    <section className="collection-story">
      <div className="collection-image"><img src="https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1200&q=90" alt="Detailed traditional Indian gold jewellery" /></div>
      <div className="collection-copy"><span>THE RAJASI COLLECTION</span><h2>Regal by tradition.<br /><em>Modern by spirit.</em></h2><p>A celebration of centuries-old artistry, reimagined with a contemporary sensibility. Every detail is shaped by hand, every motif holds a story.</p><button className="text-link">Discover the collection <Icon name="arrow" size={17} /></button><div className="craft-number"><b>120+</b><small>hours of craftsmanship<br />in every masterpiece</small></div></div>
    </section>
    <section className="section shell">
      <div className="title-row"><SectionTitle eyebrow="Most loved" title="Treasures chosen by you" /><button className="text-link" onClick={() => navigateTo("gold")}>View all pieces <Icon name="arrow" size={17} /></button></div>
      <div className="product-grid">{goldProducts.map((product, i) => <ProductCard key={product.name} product={product} badge={i === 0 ? "Bestseller" : i === 2 ? "New" : undefined} onOpen={() => navigateTo("product")} />)}</div>
    </section>
    <section className="bridal-banner">
      <img src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1800&q=90" alt="Indian bridal jewellery collection" /><div className="bridal-overlay"></div>
      <div className="bridal-content"><span>THE BRIDAL ATELIER</span><h2>For the day<br />you’ll remember <em>forever</em></h2><p>Personalised bridal consultations and heirloom pieces, designed around your story.</p><div><button className="btn gold">Explore bridal</button><button className="btn outline-light" onClick={() => navigateTo("contact")}>Book a consultation</button></div></div>
    </section>
    <section className="trust-section shell">
      <SectionTitle eyebrow="The [brand] promise" title="Jewellery you can trust" />
      <div className="trust-grid">
        <div><Icon name="shield" size={28} /><h3>Certified purity</h3><p>Every gold piece is BIS hallmarked and independently verified.</p></div>
        <div><Icon name="diamond" size={28} /><h3>Master craftsmanship</h3><p>Made by skilled artisans who carry generations of knowledge.</p></div>
        <div><Icon name="refresh" size={28} /><h3>Lifetime exchange*</h3><p>Transparent exchange support for jewellery purchased with us.</p></div>
        <div><Icon name="truck" size={28} /><h3>Insured delivery</h3><p>Secure, discreet and fully insured delivery to your doorstep.</p></div>
      </div>
    </section>
    <section className="testimonial">
      <div className="testimonial-image"><img src="https://images.unsplash.com/photo-1595150358733-9a8610849a88?auto=format&fit=crop&w=1000&q=85" alt="Indian jewellery artisan at work" /></div>
      <div className="testimonial-copy"><span>STORIES FROM OUR COMMUNITY</span><div className="quote">“</div><blockquote>[Editable customer testimonial placeholder. Add an authentic verified customer story here.]</blockquote><p>— [Customer name], [City]</p><div className="dots"><i></i><i></i><i></i></div></div>
    </section>
    <section className="instagram section shell"><SectionTitle eyebrow="@yourbrandhandle" title="The world of [your brand]" copy="Follow our journey from the artisan’s bench to your most cherished moments." /><div>{categories.slice(0, 5).map((category) => <img key={category.name} src={category.image} alt="" />)}</div></section>
    <Newsletter />
  </main>;
}

function Newsletter() {
  return <section className="newsletter"><div><span>A NOTE FROM OUR ATELIER</span><h2>Stories of craft, delivered.</h2><p>New collections, jewellery care and private event invitations.</p></div><form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Enter your email address" aria-label="Email address" /><button type="submit">Subscribe <Icon name="arrow" size={16} /></button><small>By subscribing, you agree to our privacy policy.</small></form></section>;
}

function ListingPage({ type }: { type: "gold" | "silver" }) {
  const products = type === "gold" ? goldProducts : silverProducts;
  const categoriesList = type === "gold" ? ["Necklaces", "Rings", "Earrings", "Bangles", "Chains", "Mangalsutra"] : ["Rings", "Chains", "Anklets", "Bracelets", "Pendants"];
  return <main className="listing-page">
    <div className="page-hero"><span>FINE {type.toUpperCase()} JEWELLERY</span><h1>{type === "gold" ? "Crafted in Gold" : "Silver, Refined"}</h1><p>{type === "gold" ? "Enduring forms, masterfully shaped in hallmarked gold." : "Contemporary heirlooms in luminous 925 silver."}</p></div>
    <div className="category-pills shell">{categoriesList.map((x) => <button key={x}>{x}</button>)}</div>
    <div className="catalog shell">
      <aside><h3>Filters</h3>{["Category", "Price", "Weight", "Purity", "Availability"].map((x) => <details key={x} open={x === "Category"}><summary>{x}<span>+</span></summary>{x === "Category" && categoriesList.map((c) => <label key={c}><input type="checkbox" /> {c}</label>)}</details>)}</aside>
      <div className="catalog-main"><div className="catalog-tools"><span>{products.length} pieces</span><button className="filter-mobile">Filters</button><label>Sort by <select><option>Featured</option><option>Newest</option><option>Price: Low to High</option></select></label></div><div className="product-grid">{[...products, ...products].map((product, i) => <ProductCard key={`${product.name}-${i}`} product={product} badge={i === 0 ? "New" : undefined} onOpen={() => navigateTo("product")} />)}</div></div>
    </div>
  </main>;
}

function ProductPage() {
  const product = goldProducts[0];
  return <main className="product-page shell">
    <div className="breadcrumbs"><button onClick={() => navigateTo("home")}>Home</button> / <button onClick={() => navigateTo("gold")}>Gold Jewellery</button> / {product.name}</div>
    <div className="product-detail">
      <div className="gallery"><div className="thumbs"><button><img src={product.image} alt="" /></button><button><img src={goldProducts[1].image} alt="" /></button><button><img src={goldProducts[2].image} alt="" /></button></div><div className="gallery-main"><img src={product.image} alt={product.name} /><span>Hover to zoom</span></div></div>
      <div className="detail-copy"><span className="detail-eyebrow">THE HERITAGE EDIT</span><h1>{product.name}</h1><p className="sku">SKU: [Editable SKU]</p><div className="detail-price">Price on request <small>Inclusive of applicable taxes</small></div><div className="chips"><span>22K Gold · 916</span><span>BIS Hallmarked</span></div>
        <div className="specs"><div><span>Gross weight</span><b>[—] g</b></div><div><span>Net gold weight</span><b>[—] g</b></div><div><span>Stone weight</span><b>[—] ct</b></div></div>
        <div className="breakdown"><h3>Transparent price breakdown</h3><p><span>Gold value</span><b>₹ [Editable]</b></p><p><span>Making charges</span><b>₹ [Editable]</b></p><p><span>GST</span><b>₹ [Editable]</b></p></div>
        <p className="availability"><i></i> Available to order · [Editable lead time]</p>
        <button className="btn burgundy full">Enquire on WhatsApp <Icon name="whatsapp" /></button><button className="wishlist-btn"><Icon name="heart" /> Add to wishlist</button>
        <div className="detail-notes"><p><Icon name="shield" /> Certified purity and authenticity</p><p><Icon name="truck" /> Complimentary insured delivery</p><p><Icon name="refresh" /> Lifetime exchange available*</p></div>
      </div>
    </div>
    <section className="section related"><SectionTitle eyebrow="You may also love" title="Continue discovering" /><div className="product-grid">{goldProducts.slice(1).map((p) => <ProductCard key={p.name} product={p} />)}</div></section>
  </main>;
}

function AboutPage() {
  return <main>
    <div className="about-hero"><img src="/assets/jewellery-hero.png" alt="Fine jewellery campaign" /><div><span>OUR STORY</span><h1>Made with patience.<br /><em>Worn with meaning.</em></h1></div></div>
    <section className="story-intro shell"><span>[ESTABLISHED YEAR]</span><h2>We believe the finest jewellery holds more than beauty. It holds memory.</h2><p>[Editable brand introduction] Share the story of your family jewellery business, your values, and the community you serve. This space is intentionally ready for your authentic story.</p></section>
    <section className="story-grid"><img src="https://images.unsplash.com/photo-1577702312706-e23ff063064f?auto=format&fit=crop&w=1200&q=85" alt="Jewellery craftsmanship" /><div><span>OUR CRAFT</span><h2>Human hands.<br />Timeless skill.</h2><p>Every piece passes through the hands of experienced artisans, from the first sketch to final polish. Traditional techniques meet exacting modern standards.</p><div className="story-stat"><b>[—]</b><span>master artisans</span><b>[—]</b><span>quality checks</span></div></div></section>
    <section className="values shell"><SectionTitle eyebrow="What guides us" title="Built on enduring values" /><div><article><b>01</b><h3>Authenticity</h3><p>Honest materials, certified purity and transparent guidance.</p></article><article><b>02</b><h3>Craftsmanship</h3><p>Respect for traditional skill and uncompromising attention to detail.</p></article><article><b>03</b><h3>Relationships</h3><p>Service that continues long after a piece leaves our atelier.</p></article></div></section>
  </main>;
}

function ContactPage() {
  return <main className="contact-page">
    <div className="page-hero"><span>WE’RE HERE TO HELP</span><h1>Visit our boutique</h1><p>Discover our collections in person or speak with a jewellery advisor.</p></div>
    <div className="contact-layout shell"><div className="contact-info"><span>OUR BOUTIQUE</span><h2>[Business name]</h2><p><Icon name="location" /> [Editable shop address]<br />[City, State — PIN]</p><p><Icon name="phone" /> [Phone number]<br />[WhatsApp number]</p><p><Icon name="clock" /> [Business days and hours]</p><button className="btn burgundy">Chat on WhatsApp <Icon name="whatsapp" /></button></div><div className="map-placeholder"><Icon name="location" size={38} /><b>Google Maps Embed</b><span>Add your verified business location here</span></div></div>
    <section className="contact-form-wrap"><div><span>PERSONAL ASSISTANCE</span><h2>How may we help?</h2><p>Send us a note and a jewellery advisor will get back to you during business hours.</p></div><form onSubmit={(e) => e.preventDefault()}><label>Full name<input placeholder="Your name" /></label><label>Phone number<input placeholder="+91" /></label><label>Email address<input type="email" placeholder="you@example.com" /></label><label>I’m interested in<select><option>Select a topic</option><option>Product enquiry</option><option>Bridal consultation</option><option>Store visit</option></select></label><label className="wide">Message<textarea placeholder="Tell us how we can assist you" rows={4}></textarea></label><button className="btn burgundy">Send enquiry <Icon name="arrow" /></button></form></section>
  </main>;
}

function RatesPage() {
  return <main className="rates-page">
    <div className="page-hero"><span>TRANSPARENT. CURRENT. CLEAR.</span><h1>Live Gold & Silver Rates</h1><p>Indicative precious metal prices to help you make an informed choice.</p></div>
    <RateStrip />
    <section className="rate-tools shell">
      <div className="chart-card"><div><h2>Gold rate history</h2><select><option>Last 30 days</option><option>Last 3 months</option></select></div><div className="chart"><span>₹ [—]</span><svg viewBox="0 0 600 180" preserveAspectRatio="none"><path d="M0 145 C60 130, 80 135, 120 110 S190 120, 230 85 S310 100, 350 60 S420 80, 460 45 S530 55, 600 25" /><path className="fill" d="M0 145 C60 130,80 135,120 110S190 120,230 85S310 100,350 60S420 80,460 45S530 55,600 25V180H0Z" /></svg><div><span>[Date]</span><span>[Date]</span><span>[Date]</span></div></div><small>Illustrative chart placeholder — connect an approved live rate source before publishing.</small></div>
      <div className="calculator"><span>JEWELLERY ESTIMATOR</span><h2>Price calculator</h2><p>Estimate metal value based on indicative rates.</p><label>Metal & purity<select><option>22K Gold</option><option>24K Gold</option><option>18K Gold</option><option>999 Silver</option></select></label><label>Weight (grams)<input type="number" placeholder="0.00" /></label><button className="btn burgundy full">Calculate estimate</button><div><span>Estimated metal value</span><b>₹ [—]</b></div><small>Excludes making charges, stones and taxes.</small></div>
    </section>
  </main>;
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  globalNavigate = (next) => { setPage(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  useEffect(() => { document.title = "[Business Name] — Premium Indian Jewellery"; }, []);
  return <div><Header current={page} />{page === "home" && <HomePage />}{page === "gold" && <ListingPage type="gold" />}{page === "silver" && <ListingPage type="silver" />}{page === "product" && <ProductPage />}{page === "about" && <AboutPage />}{page === "contact" && <ContactPage />}{page === "rates" && <RatesPage />}<Footer /><a className="floating-wa" href="#contact" onClick={(e) => { e.preventDefault(); navigateTo("contact"); }} aria-label="Contact us on WhatsApp"><Icon name="whatsapp" /></a></div>;
}
