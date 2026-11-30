import {
  Bell,
  Bike,
  ChefHat,
  Clock,
  Heart,
  House,
  MapPin,
  Navigation,
  Package,
  Receipt,
  Search,
  Star,
  TrendingUp,
  User,
} from "lucide-react";
import { serviceAreas } from "@/config/market";
import { formatCurrency } from "@/lib/format";
import { StatusBar } from "@/components/device-frame";

/*
 * Illustrative app screens for marketing mockups. Restaurant names and
 * figures are generic examples, not real businesses or company metrics.
 * Screens are aria-hidden; the surrounding copy describes each app.
 */

const area = serviceAreas[2]?.name ?? serviceAreas[0]?.name ?? "";

function FoodThumb({ hue }: { hue: "orange" | "purple" | "green" }) {
  const cls = {
    orange: "from-accent/80 to-amber-300",
    purple: "from-primary-light to-fuchsia-300",
    green: "from-emerald-500 to-lime-300",
  }[hue];
  return (
    <div className={`relative h-14 overflow-hidden rounded-lg bg-gradient-to-br ${cls}`}>
      <div className="absolute -right-2 -bottom-3 size-10 rounded-full bg-white/30" />
      <div className="absolute top-2 left-2 size-5 rounded-full bg-white/40" />
    </div>
  );
}

export function CustomerScreen() {
  const restaurants = [
    { name: "Gambian Kitchen", dish: "Domoda · Benachin", price: 300, hue: "orange" as const },
    { name: "Coastal Grill", dish: "Afra · Grilled fish", price: 450, hue: "purple" as const },
  ];
  return (
    <div aria-hidden className="flex h-full flex-col bg-lavender text-ink">
      <div className="rounded-b-3xl bg-gradient-to-br from-primary-deep to-primary pb-4">
        <StatusBar onDark />
        <div className="px-4 pt-1">
          <p className="text-[9px] text-white/70">Deliver to</p>
          <p className="flex items-center gap-1 text-[12px] font-bold text-white">
            <MapPin className="size-3" /> {area}
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[10px] text-muted">
            <Search className="size-3" /> Search restaurants or dishes
          </div>
        </div>
      </div>
      <div className="flex gap-1.5 px-4 pt-3 text-[9px] font-semibold">
        <span className="rounded-full bg-accent px-2.5 py-1 text-ink">Gambian</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-primary">Grills</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-primary">Fast food</span>
      </div>
      <div className="mx-4 mt-3 rounded-xl bg-gradient-to-r from-accent to-amber-400 p-3 text-ink">
        <p className="text-[9px] font-semibold uppercase">Hungry?</p>
        <p className="text-[12px] font-extrabold leading-tight">Gambian favourites, delivered hot</p>
      </div>
      <p className="px-4 pt-3 text-[11px] font-bold">Popular near you</p>
      <div className="grid grid-cols-2 gap-2 px-4 pt-2">
        {restaurants.map((r) => (
          <div key={r.name} className="rounded-xl bg-white p-1.5 shadow-soft">
            <FoodThumb hue={r.hue} />
            <p className="mt-1.5 truncate text-[10px] font-bold">{r.name}</p>
            <p className="truncate text-[8px] text-muted">{r.dish}</p>
            <div className="mt-1 flex items-center justify-between text-[8px]">
              <span className="font-bold text-primary">from {formatCurrency(r.price)}</span>
              <span className="flex items-center gap-0.5 text-muted">
                <Star className="size-2.5 fill-accent text-accent" /> 4.8
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex justify-around border-t border-line bg-white py-2.5 text-muted">
        <House className="size-4 text-primary" />
        <Search className="size-4" />
        <Receipt className="size-4" />
        <Heart className="size-4" />
        <User className="size-4" />
      </div>
    </div>
  );
}

export function RiderScreen() {
  return (
    <div aria-hidden className="relative flex h-full flex-col bg-[#eeeaf8] text-ink">
      {/* Stylised map */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 430" preserveAspectRatio="xMidYMid slice">
        <g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round">
          <path d="M-10 120 L210 90" />
          <path d="M-10 260 L210 300" />
          <path d="M60 -10 L80 440" />
          <path d="M150 -10 L130 440" />
        </g>
        <path d="M72 300 C 75 230, 140 220, 138 150" stroke="#6d28d9" strokeWidth="4" fill="none" strokeDasharray="1 7" strokeLinecap="round" />
        <circle cx="72" cy="300" r="7" fill="#f97316" stroke="#fff" strokeWidth="3" />
        <circle cx="138" cy="150" r="7" fill="#6d28d9" stroke="#fff" strokeWidth="3" />
      </svg>
      <div className="relative">
        <StatusBar />
        <div className="mx-3 mt-1 flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-soft">
          <span className="flex items-center gap-1.5 text-[10px] font-bold">
            <span className="size-2 rounded-full bg-primary ring-2 ring-primary/25" /> Online
          </span>
          <span className="text-[10px] font-bold text-primary">Today {formatCurrency(1450)}</span>
        </div>
      </div>
      <div className="relative mt-auto rounded-t-3xl bg-white p-4 shadow-lift">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-extrabold">New delivery request</p>
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[9px] font-bold text-accent-ink">
            {formatCurrency(120)}
          </span>
        </div>
        <div className="mt-3 space-y-2 text-[9px]">
          <div className="flex items-start gap-2">
            <ChefHat className="mt-0.5 size-3 text-accent" />
            <div>
              <p className="font-bold">Pickup · Gambian Kitchen</p>
              <p className="text-muted">1.2 km away</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-3 text-primary" />
            <div>
              <p className="font-bold">Drop-off · {area}</p>
              <p className="text-muted">3.4 km trip · ~14 min</p>
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_2fr] gap-2 text-[10px] font-bold">
          <span className="rounded-lg bg-lavender py-2 text-center text-primary">Decline</span>
          <span className="flex items-center justify-center gap-1 rounded-lg bg-primary py-2 text-white">
            <Navigation className="size-3" /> Accept
          </span>
        </div>
      </div>
    </div>
  );
}

export function RestaurantScreen() {
  const orders = [
    { id: "#1042", items: "2 × Chicken yassa", total: 700, status: "New", cls: "bg-accent/15 text-accent-ink" },
    { id: "#1041", items: "1 × Benachin, 2 × Wonjo", total: 400, status: "Preparing", cls: "bg-lavender text-primary" },
    { id: "#1040", items: "3 × Afra platter", total: 1350, status: "Ready", cls: "bg-primary text-white" },
  ];
  return (
    <div aria-hidden className="flex h-full flex-col bg-lavender text-ink">
      <StatusBar />
      <div className="flex items-center justify-between px-4 pt-1">
        <div>
          <p className="text-[9px] text-muted">Good afternoon</p>
          <p className="text-[12px] font-extrabold">Gambian Kitchen</p>
        </div>
        <span className="relative flex size-7 items-center justify-center rounded-full bg-white text-primary shadow-soft">
          <Bell className="size-3.5" />
          <span className="absolute top-1 right-1 size-1.5 rounded-full bg-accent" />
        </span>
      </div>
      <div className="mx-4 mt-3 rounded-xl bg-gradient-to-br from-primary-deep to-primary p-3 text-white">
        <p className="text-[9px] text-white/75">Today&apos;s sales</p>
        <p className="text-[18px] font-extrabold">{formatCurrency(8450)}</p>
        <p className="flex items-center gap-1 text-[8px] text-white/80">
          <TrendingUp className="size-2.5" /> 24 orders today
        </p>
      </div>
      <div className="mx-4 mt-2 grid grid-cols-2 gap-2 text-[9px]">
        <div className="rounded-xl bg-white p-2 shadow-soft">
          <Package className="size-3 text-primary" />
          <p className="mt-1 font-extrabold">3 active</p>
          <p className="text-muted">orders</p>
        </div>
        <div className="rounded-xl bg-white p-2 shadow-soft">
          <Clock className="size-3 text-accent" />
          <p className="mt-1 font-extrabold">18 min</p>
          <p className="text-muted">avg. prep</p>
        </div>
      </div>
      <p className="px-4 pt-3 text-[11px] font-bold">Incoming orders</p>
      <div className="space-y-1.5 px-4 pt-2">
        {orders.map((o) => (
          <div key={o.id} className="flex items-center justify-between rounded-xl bg-white p-2 shadow-soft">
            <div className="min-w-0">
              <p className="text-[9px] font-bold">{o.id}</p>
              <p className="truncate text-[8px] text-muted">{o.items}</p>
            </div>
            <div className="text-right">
              <span className={`rounded-full px-1.5 py-0.5 text-[7px] font-bold ${o.cls}`}>{o.status}</span>
              <p className="mt-0.5 text-[8px] font-bold">{formatCurrency(o.total)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex justify-around border-t border-line bg-white py-2.5 text-muted">
        <House className="size-4 text-primary" />
        <Receipt className="size-4" />
        <ChefHat className="size-4" />
        <Bike className="size-4" />
      </div>
    </div>
  );
}
