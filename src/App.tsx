import { useEffect, useRef, useState } from 'react'

const scenes = [
  {
    id: 'the-duo', number: '01', name: 'The Duo', menuName: 'The Yabbok Duo',
    ghost: 'YABBOK', eyebrow: 'The Yabbok Hair Care Duo',
    title: 'Care from', accentTitle: 'root to tip.',
    intro: 'Yabbok Shea Cream helps dry hair hold on to moisture. Yabbok Herbal Oil cares for your scalp and brings shine to dull strands.',
    products: ['shea', 'oil'], next: 'Next: Herbal Oil ↓',
  },
  {
    id: 'herbal-oil', number: '02', name: 'Herbal Oil', menuName: 'Yabbok Herbal Oil',
    ghost: 'OIL', eyebrow: '02 / Scalp Care & Shine',
    title: 'Yabbok', accentTitle: 'Herbal Oil',
    intro: 'An herbal oil for all hair types that helps soothe a dry scalp, strengthen weak strands, and add shine.',
    size: '10.14 fl. oz. / 300 mL',
    benefits: [
      'Helps strengthen weak strands and reduce breakage.',
      'Supports healthier-looking, fuller hair.',
      'Helps soothe an itchy, dry, or flaky scalp.',
      'Helps reduce excessive shedding associated with dryness.',
      'Adds shine to dull hair.',
      'Helps with visible dandruff flakes and scalp dryness.',
      'Helps maintain and care for your edges.',
    ],
    products: ['oil'],
  },
  {
    id: 'shea-cream', number: '03', name: 'Shea Cream', menuName: 'Yabbok Shea Cream',
    ghost: 'SHEA', eyebrow: '03 / Moisture & Softness',
    title: 'Yabbok', accentTitle: 'Shea Cream',
    intro: 'A rich shea cream infused with chebe to help dry, brittle hair retain moisture and make thick, coarse strands easier to manage.',
    size: '6.9 fl. oz. / 200 mL',
    benefits: [
      'Helps soften dry, brittle hair.',
      'Helps reduce breakage caused by dryness.',
      'Helps prevent moisture loss.',
      'Helps manage frizz and rough texture.',
      'Helps improve the appearance of dry, split ends.',
      'Makes thick, coarse hair easier to manage.',
    ],
    products: ['shea'],
  },
] as const

const iconButton = 'grid size-11 shrink-0 place-items-center rounded-full border border-[#f5d6bb60]'
const label = 'text-sm font-semibold uppercase tracking-[.13em]'
const productNames = { oil: 'Yabbok Herbal Oil', shea: 'Yabbok Shea Cream' }

function Icon({ arrow = false }: { arrow?: boolean }) {
  return (
    <svg aria-hidden="true" className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={arrow ? 'M12 4v16m-6-6 6 6 6-6' : 'M3 8h18M3 16h18'} />
    </svg>
  )
}

function WoodenPlatform() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 60" className="absolute bottom-0 left-[var(--product-x)] w-[clamp(230px,33vw,400px)] -translate-x-1/2 translate-y-[70%] drop-shadow-[0_14px_12px_#11080b99]">
      <defs>
        <linearGradient id="hero-wood-top" x2="0" y2="100%">
          <stop stopColor="#71462e" />
          <stop offset=".45" stopColor="#ad7950" />
          <stop offset="1" stopColor="#855538" />
        </linearGradient>
        <linearGradient id="hero-wood-edge" x2="0" y2="100%">
          <stop stopColor="#805037" />
          <stop offset="1" stopColor="#3d241a" />
        </linearGradient>
      </defs>
      <path d="M4 18h392v21a196 17 0 0 1-392 0Z" fill="url(#hero-wood-edge)" />
      <ellipse cx="200" cy="18" rx="196" ry="17" fill="url(#hero-wood-top)" stroke="#cc9466" strokeWidth=".6" />
      <g fill="none" stroke="#4d2b1d" strokeWidth=".9" opacity=".7">
        <path d="M17 15c68 6 122-6 194-6s98 6 157 3M12 21c85 8 115-7 196-7 58 0 103 9 180 3M43 27c62 3 111-6 171-6 54 0 101 5 153 3M93 31c46-1 77-5 126-5s74 4 100 3" />
        <path d="M8 35c54 20 326 21 384 0M13 42c77 18 302 17 371 0" />
      </g>
    </svg>
  )
}

function OilBenefitIcon({ kind }: { kind: 'herbal' | 'moisture' | 'strength' }) {
  return (
    <svg aria-hidden="true" className="size-7" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      {kind === 'herbal' ? (
        <>
          <path d="M25.5 6.5C17.5 7 11.5 12 12.5 19.5c7.5 1.5 13-4.5 13-13Z" />
          <path d="M12.5 19.5c-2-4-5-5.5-8-6.5 0 6 3.5 9.5 9 9.5M12.5 19.5 9 27" />
        </>
      ) : kind === 'moisture' ? (
        <>
          <path d="M16 5S8.5 14 8.5 19a7.5 7.5 0 0 0 15 0C23.5 14 16 5 16 5Z" />
          <path d="M12.5 20.5c.5 2 2 3.5 4 4" />
        </>
      ) : (
        <>
          <path d="M16 4.5 25 8v6.5c0 6-3.5 10-9 13-5.5-3-9-7-9-13V8l9-3.5Z" />
          <path d="m11.5 16.5 3 3 6-6.5" />
        </>
      )}
    </svg>
  )
}

type EntranceState = 'static' | 'ready' | 'playing'

function Product({ kind, hero, entranceState, stagger }: { kind: keyof typeof productNames; hero: boolean; entranceState: EntranceState; stagger: boolean }) {
  const [missing, setMissing] = useState(false)
  const entrance = entranceState === 'playing'
    ? hero
      ? `motion-safe:animate-[hero-rise_var(--hero-rise-time)_both] ${stagger ? '[animation-delay:var(--hero-stagger)]' : ''}`
      : 'motion-safe:animate-[product-fall_.95s_cubic-bezier(.32,.08,.35,1)_both]'
    : entranceState === 'ready' ? 'motion-safe:opacity-0' : ''
  return (
    <figure className={`relative shrink-0 ${kind === 'oil' ? 'h-[var(--oil-height)] aspect-[195/704]' : 'h-[calc(var(--oil-height)*309/704)] aspect-[218/309]'}`}>
      <div className={`absolute inset-0 origin-bottom drop-shadow-[6px_4px_8px_#10080c60] ${kind === 'oil' ? '[--lean:5deg] [--drift:28px]' : '[--lean:-4deg] [--drift:14px]'} ${entrance}`}>
        {missing ? (
          <span className="grid h-full place-items-center rounded-2xl border border-[#f5d6bb60] bg-[#2e191f] px-2 text-center text-sm">{productNames[kind]}</span>
        ) : (
          <img
            src={`${import.meta.env.BASE_URL}yabbok-${kind}.webp`}
            className="size-full object-contain"
            alt={productNames[kind]}
            onError={() => setMissing(true)}
          />
        )}
      </div>
    </figure>
  )
}

function Scene({ scene, nextId }: { scene: (typeof scenes)[number]; nextId: string }) {
  const section = useRef<HTMLElement>(null)
  const lineup = useRef<HTMLDivElement>(null)
  const [entranceState, setEntranceState] = useState<EntranceState>('static')
  const hero = scene.id === 'the-duo'
  const oil = scene.id === 'herbal-oil'
  useEffect(() => {
    const sceneElement = section.current
    const products = lineup.current
    if (!sceneElement || !products || !('IntersectionObserver' in window)) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const visibleProductRatio = 0.25
    let sceneVisible = false
    let productsVisible = false
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === sceneElement) sceneVisible = entry.isIntersecting
        else productsVisible = entry.isIntersecting && entry.intersectionRatio >= visibleProductRatio

        if (motion.matches) continue
        // Only re-arm after the entire section has left. Wait for the product
        // area on return so the entrance is visible from either scroll direction.
        if (!sceneVisible) setEntranceState('ready')
        else if (productsVisible) setEntranceState('playing')
      }
    }, { threshold: [0, visibleProductRatio] })

    function syncMotion() {
      observer.disconnect()
      sceneVisible = false
      productsVisible = false
      setEntranceState(motion.matches ? 'static' : 'ready')
      if (!motion.matches) {
        observer.observe(sceneElement!)
        observer.observe(products!)
      }
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', syncMotion)
    }
  }, [])

  const palette = oil
    ? '[--accent:#bde4f7] [--wash:#254453] min-[761px]:[--product-x:31%]'
    : hero
      ? '[--accent:#f2b7c6] [--wash:#641f3c] [--hero-rise-time:1.55s] [--hero-stagger:130ms] min-[761px]:[--product-x:64%]'
      : '[--accent:#f2b7c6] [--wash:#66263f] min-[761px]:[--product-x:68%]'
  const Heading = hero ? 'h1' : 'h2'

  return (
    <section
      ref={section}
      id={scene.id}
      aria-labelledby={`${scene.id}-title`}
      className={`relative isolate min-h-svh overflow-clip bg-[radial-gradient(ellipse_at_var(--product-x)_57%,var(--wash),transparent_60%),linear-gradient(180deg,#1c1115,#160f11_94%)] px-[var(--gutter)] pt-[calc(var(--stage-height)+25px)] pb-20 not-first:border-t not-first:border-[#c8845942] [--product-x:50%] [--oil-height:clamp(225px,37svh,360px)] min-[761px]:grid min-[761px]:min-h-[max(735px,100svh)] min-[761px]:grid-cols-12 min-[761px]:items-center min-[761px]:pt-[100px] min-[761px]:pb-[clamp(155px,24svh,242px)] min-[761px]:[--oil-height:clamp(275px,48svh,495px)] ${palette} ${scene.id === 'shea-cream' ? '[--stage-height:clamp(276px,44svh,410px)]' : '[--stage-height:clamp(352px,58svh,525px)]'}`}
    >
      <span aria-hidden="true" className={`pointer-events-none absolute left-[var(--product-x)] -translate-x-1/2 whitespace-nowrap font-display text-[clamp(94px,24vw,185px)] leading-none font-medium tracking-[-.075em] text-[color-mix(in_srgb,var(--accent)_19%,transparent)] min-[761px]:top-[24%] min-[761px]:text-[min(25vw,32svh)] ${scene.id === 'shea-cream' ? 'top-[66px]' : 'top-[105px]'}`}>{scene.ghost}</span>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--stage-height)-22px)] min-[761px]:bottom-[clamp(103px,18svh,190px)] min-[761px]:h-auto">
        {hero && <WoodenPlatform />}
        <div className={`absolute inset-0 ${hero ? 'overflow-clip' : ''}`}>
          <div ref={lineup} className="absolute bottom-0 left-[var(--product-x)] flex -translate-x-1/2 items-end gap-[clamp(13px,2.2vw,38px)]">
            {scene.products.map((kind, i) => <Product key={kind} kind={kind} hero={hero} entranceState={entranceState} stagger={i > 0} />)}
          </div>
        </div>
      </div>
      <div className={`relative mx-auto max-w-[530px] min-[761px]:mx-0 min-[761px]:max-w-[510px] ${oil ? 'min-[761px]:col-start-7 min-[761px]:col-end-13' : 'min-[761px]:col-span-5'} ${hero && entranceState === 'playing' ? 'motion-safe:animate-[hero-copy_.42s_ease-out_calc(var(--hero-rise-time)+var(--hero-stagger))_both] focus-within:animate-none!' : ''}`}>
        <p className={`${label} mb-[13px] text-[var(--accent)] min-[761px]:mb-4`}>{scene.eyebrow}</p>
        <Heading id={`${scene.id}-title`} className={`font-display leading-[.88] font-medium tracking-[-.065em] ${hero ? 'text-[clamp(48px,12.8vw,95px)] min-[761px]:text-[clamp(56px,7.2vw,123px)]' : 'text-[clamp(48px,11vw,77px)] min-[761px]:text-[clamp(48px,5.9vw,96px)]'}`}>
          {scene.title} <span className={`block text-[var(--accent)] ${hero ? 'italic' : ''}`}>{scene.accentTitle}</span>
        </Heading>
        <p className="mt-4 max-w-[46ch] text-pretty text-[#e1cec6] min-[761px]:mt-[21px]">{scene.intro}</p>
        {hero ? (
          <a href="#herbal-oil" className={`${label} mt-[18px] inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--accent)] bg-white/5 px-[17px] hover:bg-[var(--accent)] hover:text-[#201019] min-[761px]:mt-6`}>
            Explore the ritual <Icon arrow />
          </a>
        ) : (
          <>
            <p className={`${label} mt-[17px] text-[var(--accent)]`}>{scene.size}</p>
            <div id={oil ? 'oil-benefits' : 'shea-benefits'} className="mt-4 scroll-mt-[22px] border-t border-[#f5d6bb38] pt-3.5">
              {oil ? (
                <div className="mt-1 grid gap-2.5">
                  {[
                    { kind: 'herbal' as const, title: 'Natural herbal care', text: 'Nourishes the scalp with botanical oils.' },
                    { kind: 'moisture' as const, title: 'Hydration & moisture', text: 'Soothes dryness and helps reduce flakes.' },
                    { kind: 'strength' as const, title: 'Strength, shine & protection', text: 'Supports stronger strands and healthier edges.' },
                  ].map(benefit => (
                    <div key={benefit.title} className="flex items-center gap-3.5">
                      <span className="grid size-[58px] shrink-0 place-items-center rounded-full bg-[#bde4f7] text-[#244351]">
                        <OilBenefitIcon kind={benefit.kind} />
                      </span>
                      <span>
                        <strong className="block text-[15px] leading-tight text-white">{benefit.title}</strong>
                        <span className="mt-1 block text-sm leading-snug text-[#d4e7ed]">{benefit.text}</span>
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <p className={`${label} text-[var(--accent)]`}>Benefits</p>
                  <ul className="mt-2 list-disc space-y-[3px] pl-[1.15em] text-sm text-[#e1cec6] marker:text-[var(--accent)]">
                    {scene.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}
                  </ul>
                </>
              )}
            </div>
          </>
        )}
      </div>
      {scene.next && (
        <div className={`${label} absolute inset-x-[var(--gutter)] bottom-[13px] flex items-center justify-end tracking-[.11em] text-[#e1cec6] min-[761px]:bottom-[17px]`}>
          <a className="inline-flex min-h-11 items-center text-right text-[var(--accent)] hover:underline" href={`#${nextId}`}>{scene.next}</a>
        </div>
      )}
    </section>
  )
}

export default function App() {
  const menu = useRef<HTMLElement>(null)
  return (
    <div className="relative [--gutter:clamp(20px,5.5vw,94px)]">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 border-b border-[#f5d6bb29] px-[var(--gutter)] py-[11px] min-[761px]:py-[17px]">
        <a href="#the-duo" aria-label="Yabbok Hair Care, home" className="inline-flex min-h-11 items-center gap-3 font-display text-[29px] leading-none font-medium tracking-[-.05em]">
          <span aria-hidden="true" className="grid h-[34px] w-[30px] place-items-center rounded-[50%] border border-[#edc591] text-[23px] text-[#edc591]">Y</span>Yabbok
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-[clamp(14px,3vw,44px)]">
          {scenes.map(scene => <a key={scene.id} href={`#${scene.id}`} className="hidden min-h-11 items-center text-sm hover:text-[#edc591] min-[761px]:flex">{scene.name}</a>)}
          <button type="button" className={iconButton} popoverTarget="section-menu" aria-label="Open product menu"><Icon /></button>
        </nav>
      </header>
      <main>
        {scenes.map((scene, i) => <Scene key={scene.id} scene={scene} nextId={scenes[(i + 1) % scenes.length].id} />)}
      </main>
      <aside ref={menu} id="section-menu" popover="auto" aria-labelledby="menu-title" className="fixed inset-[78px_var(--gutter)_auto_auto] m-0 max-h-[calc(100svh-100px)] w-[min(365px,calc(100%-2*var(--gutter)))] overflow-auto rounded-md border border-[#bc8c6a] bg-[#2e191f] p-[23px] text-[#fff2e9] shadow-xl backdrop:bg-[#180d1059]">
        <button type="button" className={`${iconButton} absolute top-[9px] right-[9px] text-[23px]`} popoverTarget="section-menu" popoverTargetAction="hide" aria-label="Close product menu">×</button>
        <h2 id="menu-title" className="mb-3.5 pr-10 font-display text-[32px] leading-none font-medium">Explore Yabbok</h2>
        <nav aria-label="Product menu" className="grid">
          {scenes.map(scene => <a key={scene.id} href={`#${scene.id}`} onClick={() => menu.current?.hidePopover()} className="flex min-h-11 items-center border-b border-[#957a644f] hover:text-[#edc591]">{scene.number} — {scene.menuName}</a>)}
        </nav>
      </aside>
    </div>
  )
}
