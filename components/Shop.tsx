"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Flower2,
  Heart,
  Leaf,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { categories, formatINR, products, type Category, type Product } from "@/lib/products";
import FlowerArt from "@/components/FlowerArt";

type Sort = "featured" | "price-low" | "price-high" | "rating";
type Cart = Record<string, number>;

const FREE_DELIVERY_AT = 999;
const DELIVERY_FEE = 79;

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function Shop() {
  const [category, setCategory] = useState<"All" | Category>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [cart, setCart] = useState<Cart>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setCart(load("petalnest-cart", {}));
    setWishlist(load("petalnest-wishlist", []));
  }, []);
  useEffect(() => {
    localStorage.setItem("petalnest-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("petalnest-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)),
    );
    switch (sort) {
      case "price-low":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-high":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [category, query, sort]);

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === id)!, qty }))
    .filter((i) => i.product && i.qty > 0);
  const cartCount = cartItems.reduce((n, i) => n + i.qty, 0);
  const subtotal = cartItems.reduce((n, i) => n + i.product.price * i.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE;

  const addToCart = (p: Product) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
    setToast(`${p.name} added to your basket`);
  };
  const setQty = (id: string, qty: number) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  const toggleWish = (id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  return (
    <div className="min-h-screen bg-petal font-body text-ink">
      {/* Announcement */}
      <div className="bg-wine px-4 py-2 text-center text-xs font-medium tracking-wide text-blush sm:text-sm">
        Same-day delivery in the city on orders before 6 PM · Free delivery over {formatINR(FREE_DELIVERY_AT)}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-blush/70 bg-petal/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-rose text-white shadow-bloom">
              <Flower2 className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl font-bold tracking-tight text-wine">
              Petal<span className="text-rose">Nest</span>
            </span>
          </Link>
          <nav className="ml-2 hidden items-center gap-6 text-sm font-medium text-ink/70 lg:flex">
            <a href="#shop" className="hover:text-rose">Shop</a>
            <a href="#occasions" className="hover:text-rose">Occasions</a>
            <a href="#story" className="hover:text-rose">Our story</a>
            <a href="#reviews" className="hover:text-rose">Reviews</a>
          </nav>
          <div className="relative ml-auto hidden w-56 md:block xl:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roses, lilies, gifts…"
              className="w-full rounded-full border border-blush bg-white py-2 pl-9 pr-4 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20"
            />
          </div>
          <Link
            href="/login"
            className="hidden rounded-full border border-wine/20 px-4 py-2 text-sm font-semibold text-wine transition hover:border-rose hover:text-rose sm:block"
          >
            Sign in
          </Link>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-full bg-wine px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose"
            aria-label={`Open basket, ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Basket</span>
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-gold text-[11px] font-bold text-wine">
                {cartCount}
              </span>
            )}
          </button>
        </div>
        <div className="px-4 pb-3 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search flowers & gifts…"
              className="w-full rounded-full border border-blush bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-rose"
            />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blush/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-24 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-rose/30 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-rose">
              <Sparkles className="h-3.5 w-3.5" /> Cut fresh every morning
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-wine sm:text-6xl lg:text-7xl">
              Flowers that say it{" "}
              <em className="bg-gradient-to-r from-rose to-gold bg-clip-text not-italic text-transparent">
                before you do.
              </em>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70">
              Hand-tied bouquets, festive garlands and living gifts — arranged by local
              florists and delivered the same day, still cool from the morning market.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3 font-semibold text-white shadow-bloom transition hover:bg-wine"
              >
                Shop bouquets <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#occasions"
                className="inline-flex items-center gap-2 rounded-full border border-wine/25 bg-white/70 px-6 py-3 font-semibold text-wine transition hover:border-rose hover:text-rose"
              >
                Shop by occasion
              </a>
            </div>
            <dl className="mt-10 flex gap-8 text-center sm:gap-12">
              {[
                ["25k+", "bouquets delivered"],
                ["4.9★", "average rating"],
                ["3 hrs", "fastest delivery"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-bold text-wine">{v}</dd>
                  <dd className="text-xs uppercase tracking-wide text-ink/50">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative animate-drift">
            <div className="overflow-hidden rounded-[2rem] shadow-bloom ring-1 ring-white/60">
              <div className="aspect-[4/3]">
                <FlowerArt product={products[0]} />
              </div>
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-bloom">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blush text-rose">
                <Truck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-wine">Delivered today</p>
                <p className="text-xs text-ink/60">Order by 6 PM · live tracking</p>
              </div>
            </div>
            <div className="absolute -top-4 right-5 rounded-2xl bg-wine px-4 py-2 text-sm font-semibold text-blush shadow-bloom">
              From {formatINR(599)}
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-blush/70 bg-white/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {[
            [Leaf, "Farm-fresh stems", "Sourced daily, never warehoused"],
            [Clock, "Same-day delivery", "Order by 6 PM, blooms by evening"],
            [ShieldCheck, "Freshness promise", "Wilted on arrival? Free replacement"],
            [Heart, "Handwritten notes", "Your words, on a card, free"],
          ].map(([Icon, title, sub]) => {
            const I = Icon as typeof Leaf;
            return (
              <div key={title as string} className="flex gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush/70 text-rose">
                  <I className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-wine">{title as string}</p>
                  <p className="text-sm text-ink/60">{sub as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Shop */}
      <main id="shop" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-rose">The collection</p>
            <h2 className="mt-1 font-display text-4xl font-bold text-wine">Today&apos;s freshest</h2>
          </div>
          <label className="flex items-center gap-2 text-sm text-ink/70">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-blush bg-white px-3 py-2 font-medium outline-none focus:border-rose"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Categories">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                category === c
                  ? "bg-wine text-white shadow-bloom"
                  : "border border-blush bg-white text-ink/70 hover:border-rose hover:text-rose"
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto self-center text-sm text-ink/50">
            {visible.length} {visible.length === 1 ? "arrangement" : "arrangements"}
          </span>
        </div>

        {visible.length === 0 ? (
          <div className="mt-12 rounded-[2rem] border border-dashed border-rose/40 bg-white/70 px-6 py-16 text-center">
            <Flower2 className="mx-auto h-12 w-12 text-blush" />
            <h3 className="mt-4 font-display text-2xl font-bold text-wine">No blooms match that search</h3>
            <p className="mx-auto mt-2 max-w-sm text-ink/60">
              Try a different flower, or browse the full collection — something fresh is always in season.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-6 rounded-full bg-rose px-5 py-2.5 font-semibold text-white transition hover:bg-wine"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-sm ring-1 ring-blush/60 transition duration-300 hover:-translate-y-1 hover:shadow-bloom"
              >
                <div className="relative aspect-[6/5] overflow-hidden">
                  <div className="h-full w-full transition duration-500 group-hover:scale-105">
                    <FlowerArt product={p} />
                  </div>
                  {p.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-wine/90 px-3 py-1 text-xs font-semibold text-blush">
                      {p.badge}
                    </span>
                  )}
                  <button
                    onClick={() => toggleWish(p.id)}
                    aria-label={wishlist.includes(p.id) ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow transition hover:scale-110"
                  >
                    <Heart
                      className={`h-[18px] w-[18px] ${
                        wishlist.includes(p.id) ? "fill-rose text-rose" : "text-ink/50"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                    <span className="text-rose">{p.category}</span>
                    <span className="text-ink/45">{p.stems}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-wine">{p.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-ink/60">
                    <Star className="h-4 w-4 fill-gold text-gold" />
                    <span className="font-semibold text-ink">{p.rating.toFixed(1)}</span> ({p.reviews} reviews)
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{p.description}</p>
                  <div className="mt-4 flex items-end justify-between">
                    <p>
                      <span className="font-display text-2xl font-bold text-wine">{formatINR(p.price)}</span>
                      {p.compareAt && (
                        <span className="ml-2 text-sm text-ink/40 line-through">{formatINR(p.compareAt)}</span>
                      )}
                    </p>
                    {p.compareAt && (
                      <span className="rounded-full bg-blush px-2 py-0.5 text-xs font-bold text-rose">
                        {Math.round((1 - p.price / p.compareAt) * 100)}% off
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart(p)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-wine py-3 font-semibold text-white transition hover:bg-rose"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to basket
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Occasions */}
      <section id="occasions" className="scroll-mt-28 bg-wine py-16 text-blush">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">Shop by occasion</p>
          <h2 className="mt-1 font-display text-4xl font-bold text-white">Every feeling has a flower</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Birthdays", "Bright, joyful bunches with a handwritten card.", "Seasonal"],
              ["Anniversaries", "Roses in the colour of your year together.", "Roses"],
              ["Thank you", "Lilies and orchids that linger like gratitude.", "Lilies"],
              ["Just because", "The best reason. Tulips, obviously.", "Tulips"],
            ].map(([title, sub, cat]) => (
              <button
                key={title}
                onClick={() => {
                  setCategory(cat as Category);
                  document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group rounded-[1.6rem] border border-white/15 bg-white/5 p-6 text-left transition hover:border-gold/60 hover:bg-white/10"
              >
                <Flower2 className="h-7 w-7 text-gold transition group-hover:rotate-12" />
                <h3 className="mt-4 font-display text-2xl font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-blush/80">{sub}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                  Browse <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Story + reviews */}
      <section id="story" className="mx-auto grid max-w-7xl scroll-mt-28 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] shadow-bloom">
          <div className="aspect-[4/3]">
            <FlowerArt product={products[10]} />
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-rose">Our story</p>
          <h2 className="mt-1 font-display text-4xl font-bold text-wine">
            A neighbourhood florist, grown with love
          </h2>
          <p className="mt-4 leading-relaxed text-ink/70">
            PetalNest began as a single flower cart outside the morning market. We still buy
            the way we did then — stem by stem, at dawn, from growers we know by name — and
            every bouquet is tied by hand before it leaves the shop.
          </p>
          <ul className="mt-6 space-y-3">
            {["No cold-storage warehouses — flowers sell the day they arrive", "Paper and jute wrapping, zero plastic sleeves", "Fair prices for growers, honest prices for you"].map(
              (line) => (
                <li key={line} className="flex gap-3 text-ink/75">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blush text-rose">
                    <Check className="h-3 w-3" />
                  </span>
                  {line}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-28 border-y border-blush/70 bg-white/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-display text-4xl font-bold text-wine">Loved, loudly</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["Ananya S.", "Ordered at 4 PM, roses at my mother's door by 6:30 — fresher than the market near her house."],
              ["Rohan M.", "The peonies made my proposal. She said yes before she even read the card."],
              ["Priya K.", "Weekly marigolds for the temple, always on time, always fragrant. This is my florist now."],
            ].map(([name, quote]) => (
              <figure key={name} className="rounded-[1.6rem] bg-white p-6 shadow-sm ring-1 ring-blush/60">
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-3 leading-relaxed text-ink/75">“{quote}”</blockquote>
                <figcaption className="mt-4 font-semibold text-wine">{name}</figcaption>
              </figure>
            ))}
          </div>

          {/* Newsletter */}
          <div className="mx-auto mt-12 max-w-2xl rounded-[2rem] bg-gradient-to-br from-blush to-petal p-8 text-center ring-1 ring-blush">
            <h3 className="font-display text-2xl font-bold text-wine">First to know when peonies land</h3>
            <p className="mt-1 text-sm text-ink/65">Seasonal drops and 10% off your first order. One email a week, no spam.</p>
            {subscribed ? (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-rose">
                <Check className="h-4 w-4" /> You&apos;re in — welcome to the nest.
              </p>
            ) : (
              <form
                className="mx-auto mt-5 flex max-w-md gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setSubscribed(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-full border border-blush bg-white px-4 py-3 text-sm outline-none focus:border-rose"
                />
                <button className="shrink-0 rounded-full bg-rose px-5 py-3 font-semibold text-white transition hover:bg-wine">
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink py-12 text-blush/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 font-display text-2xl font-bold text-white">
              <Flower2 className="h-6 w-6 text-rose" /> PetalNest
            </p>
            <p className="mt-2 text-sm leading-relaxed">Fresh flowers, hand-tied daily and delivered with a handwritten note.</p>
          </div>
          {[
            ["Shop", ["Roses", "Lilies", "Tulips", "Seasonal", "Gifts"]],
            ["Help", ["Delivery areas", "Freshness promise", "Track an order", "Contact us"]],
            ["Visit", ["Open daily 8 AM – 9 PM", "Same-day cutoff 6 PM", "hello@petalnest.example"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <h3 className="font-semibold text-white">{title as string}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {(links as string[]).map((l) => (
                  <li key={l}>
                    <a href="#shop" className="transition hover:text-gold">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-4 text-xs text-blush/50 sm:px-6">
          © {new Date().getFullYear()} PetalNest. Demo storefront — connect Firebase and a payment provider before taking real orders.
        </p>
      </footer>

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Basket">
          <button
            aria-label="Close basket"
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
          />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-petal shadow-bloom">
            <div className="flex items-center justify-between border-b border-blush px-5 py-4">
              <h2 className="font-display text-2xl font-bold text-wine">
                Your basket {cartCount > 0 && <span className="text-rose">({cartCount})</span>}
              </h2>
              <button onClick={() => setCartOpen(false)} aria-label="Close" className="rounded-full p-2 hover:bg-blush/60">
                <X className="h-5 w-5" />
              </button>
            </div>

            {orderPlaced ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-blush text-rose">
                  <Check className="h-8 w-8" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-wine">Order placed</h3>
                <p className="mt-2 text-ink/65">
                  Demo checkout complete — no payment was taken. Connect Firebase and a payment
                  provider to accept real orders.
                </p>
                <button
                  onClick={() => {
                    setOrderPlaced(false);
                    setCartOpen(false);
                  }}
                  className="mt-6 rounded-full bg-rose px-6 py-3 font-semibold text-white hover:bg-wine"
                >
                  Keep browsing
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <Flower2 className="h-14 w-14 text-blush" />
                <h3 className="mt-4 font-display text-2xl font-bold text-wine">Your basket is empty</h3>
                <p className="mt-2 text-ink/65">Every great bouquet starts with a single stem.</p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-6 rounded-full bg-rose px-6 py-3 font-semibold text-white hover:bg-wine"
                >
                  Browse flowers
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  <div>
                    <p className="text-sm text-ink/70">
                      {delivery === 0 ? (
                        <span className="font-semibold text-rose">You unlocked free delivery.</span>
                      ) : (
                        <>Add {formatINR(FREE_DELIVERY_AT - subtotal)} more for free delivery.</>
                      )}
                    </p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-blush/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose to-gold transition-all"
                        style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_AT) * 100)}%` }}
                      />
                    </div>
                  </div>
                  {cartItems.map(({ product: p, qty }) => (
                    <div key={p.id} className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-blush/60">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                        <FlowerArt product={p} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-wine">{p.name}</h3>
                          <button onClick={() => setQty(p.id, 0)} aria-label={`Remove ${p.name}`} className="text-ink/40 hover:text-rose">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-sm text-ink/55">{formatINR(p.price)} each</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-blush px-1 py-0.5">
                            <button onClick={() => setQty(p.id, qty - 1)} aria-label="Decrease quantity" className="rounded-full p-1 hover:bg-blush/60">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold">{qty}</span>
                            <button onClick={() => setQty(p.id, qty + 1)} aria-label="Increase quantity" className="rounded-full p-1 hover:bg-blush/60">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="font-bold text-wine">{formatINR(p.price * qty)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 border-t border-blush bg-white/70 px-5 py-4 text-sm">
                  <p className="flex justify-between"><span className="text-ink/65">Subtotal</span><span className="font-semibold">{formatINR(subtotal)}</span></p>
                  <p className="flex justify-between"><span className="text-ink/65">Delivery</span><span className="font-semibold">{delivery === 0 ? "Free" : formatINR(delivery)}</span></p>
                  <p className="flex justify-between border-t border-blush pt-2 text-base">
                    <span className="font-bold text-wine">Total</span>
                    <span className="font-display text-xl font-bold text-wine">{formatINR(subtotal + delivery)}</span>
                  </p>
                  <button
                    onClick={() => {
                      setCart({});
                      setOrderPlaced(true);
                    }}
                    className="mt-2 w-full rounded-full bg-rose py-3.5 font-semibold text-white transition hover:bg-wine"
                  >
                    Place order (demo checkout)
                  </button>
                  <p className="text-center text-xs text-ink/50">Demo only — no payment is taken.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-wine px-5 py-3 text-sm font-semibold text-blush shadow-bloom">
          <Check className="h-4 w-4 text-gold" /> {toast}
          <button onClick={() => setCartOpen(true)} className="ml-1 underline decoration-gold underline-offset-2 hover:text-white">
            View basket
          </button>
        </div>
      )}
    </div>
  );
}
