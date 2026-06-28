import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroInterior from "@/assets/hero-interior.jpg";
import foodSpread from "@/assets/food-spread.jpg";
import coffeeCraft from "@/assets/coffee-craft.jpg";
import barDetail from "@/assets/bar-detail.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "After Hrs · Modern European Restaurant · Viman Nagar, Pune" },
      { name: "description", content: "Every hour hides a story — After Hrs keeps them. A modern European restaurant tucked into Lane 13, Viman Nagar. Slow cooking, vintage interiors, hand-pulled coffee." },
      { property: "og:title", content: "After Hrs · Modern European Restaurant" },
      { property: "og:description", content: "All-day indulgence in the heart of Viman Nagar, Pune." },
    ],
  }),
  component: Index,
});

type MenuItem = { name: string; desc?: string; price: string };
type MenuSection = { id: string; title: string; tagline: string; items: MenuItem[]; footnote?: string };

const MENU: MenuSection[] = [
  {
    id: "breakfast",
    title: "The Breakfast Club",
    tagline: "We serve breakfast all day, every day.",
    items: [
      { name: "The Classic Irish Breakfast", desc: "Two eggs fried or scrambled, grilled sausages, mushrooms and tomatoes, baked beans, toasted bread.", price: "410" },
      { name: "After Hrs Benny", desc: "Toasted bread, poached eggs, wilted spinach, signature cheese hollandaise, parmesan, micro greens.", price: "330" },
      { name: "Bombay Khemma Benny", desc: "Toasted bread, fried eggs, wilted spinach, spicy chicken kheema, signature hollandaise, parmesan, micro greens.", price: "380" },
      { name: "Shakshuka", desc: "Onion tomato masala, baked eggs, amul cheese, toasted bread.", price: "350" },
      { name: "Tomato & Arugula Frittata", desc: "Fluffy frittata with tomatoes, zucchini and onions, topped with arugula salad and toasted bread.", price: "370" },
      { name: "Mushroom & Cheese Omelette", desc: "Soft gooey mushroom and cheese omelette served with toasted bread and ketchup.", price: "370" },
      { name: "Mushroom & Spinach Crepe", desc: "Steaming hot crepe stuffed with cheesy mushroom and spinach, served with a side salad.", price: "310" },
      { name: "Oats & Nachni Pancakes", desc: "Drizzled with maple syrup, whipped cream and fresh fruits.", price: "280" },
    ],
  },
  {
    id: "small-plates",
    title: "Small Plates",
    tagline: "Crafted to share, to steal, to start a conversation.",
    items: [
      { name: "Prawns in Olive Oil", desc: "Juicy prawns cooked in olive oil, garlic, paprika, lime and fresh coriander.", price: "520" },
      { name: "Fish & Chips", desc: "Fillet of fish in crispy batter, spicy fries, tartare sauce and lime.", price: "520" },
      { name: "Crispy Lotus Stems", desc: "Tossed in a sweet and spicy sauce, crunchy scallions and sesame.", price: "380" },
      { name: "Middle Eastern Loaded Hummus", desc: "Creamy hummus, pickled veggies, olives, za'atar, chilli oil, warm pita.", price: "370" },
      { name: "Fire Cracker Wings", desc: "Chicken wings tossed in our signature fire-cracker sauce, scallions, sesame.", price: "390" },
      { name: "Jerk Chicken Skewers", desc: "Chicken cubes marinated in jerk spice, flame-grilled, garlic mayo dip.", price: "390" },
      { name: "Southern Fried Chicken", desc: "Juiciest chicken in Viman Nagar tossed with cajun spice, honey mustard sauce.", price: "410" },
      { name: "Sweet Potato & Broccoli Croquettes", desc: "Crispy fried with panko crumbs, spicy garlic mayo.", price: "370" },
      { name: "After Hrs Corn Ribs", desc: "Juicy corn ribs, spicy seasoning, lime, spicy bbq mayo.", price: "360" },
      { name: "French Fries / Potato Wedges", desc: "Salted or peri peri or cajun.", price: "260" },
      { name: "Viva La Nachos", desc: "House nachos, cheese melt, tomato salsa, black beans, guacamole, sour cream, pico de gallo, parsley.", price: "390" },
    ],
  },
  {
    id: "salads",
    title: "Salads For Soul",
    tagline: "Fresh, crisp and filled with lightness.",
    items: [
      { name: "After Hrs Caesar Salad", desc: "Lettuce, olives, tomatoes, cucumbers, signature caesar dressing, croutons, parmesan.", price: "360" },
      { name: "Melon & Feta Salad", desc: "Chilled melon, arugula, lettuce, citrus feta dressing, toasted sunflower seeds.", price: "340" },
      { name: "Pear & Mascarpone Salad", desc: "Crunchy pears, pickled onions, mixed lettuce, honey mustard dressing, croutons, micro greens.", price: "370" },
      { name: "Mediterranean Chickpea Salad", desc: "Chickpeas, cucumber, pepper, olives, onions, za'atar dressing, crumbled feta.", price: "340" },
    ],
  },
  {
    id: "pasta",
    title: "Pleasures Of Pasta",
    tagline: "Italian comfort, crafted slow.",
    items: [
      { name: "Aglio Olio / Alfredo / Arrabbiata / Pesto / Rose", desc: "Your choice of pasta tossed in your favourite sauce with fresh herbs, mixed veggies and parmesan.", price: "410" },
      { name: "Truffle Wild Shroom Fettuccine", desc: "Trio of mushrooms in creamy truffle sauce.", price: "490" },
      { name: "Vegan Pesto Cashew Cream Pasta", desc: "Cashew cream blended with basil pesto.", price: "440" },
      { name: "Mac & Cheese", desc: "Triple cheese, baked with herb crust.", price: "420" },
    ],
    footnote: "Choice of pasta — Penne or Spaghetti  ·  Add chicken 80 / prawns 160  ·  Add veggies 60",
  },
  {
    id: "pizza",
    title: "Pizza Love",
    tagline: "Baked with love and patience for you to indulge.",
    items: [
      { name: "BBQ Chicken", desc: "House soft pizza base, tomato concasse, bbq'd chicken, bell peppers, olives, onions, mozzarella, fresh herbs.", price: "590" },
      { name: "Spicy Cajun Chicken", desc: "House base, tomato concasse, spicy cajun chicken, bell peppers, onions, jalapeños, mozzarella, herbs.", price: "570" },
      { name: "BBQ Cottage Cheese", desc: "House base, tomato concasse, bbq'd cottage cheese, bell peppers, olives, onions, mozzarella, herbs.", price: "550" },
      { name: "4 Cheese", desc: "House base, olive oil, feta, parmesan, mozzarella and cheddar, herbs, paprika, fried shallots.", price: "540" },
      { name: "Margherita", desc: "House base, tomato concasse, fresh basil, mozzarella.", price: "490" },
    ],
  },
  {
    id: "tacos",
    title: "Taco Tales",
    tagline: "Folded in soft shells. Tacos that satisfy every craving.",
    items: [
      { name: "Spicy Chicken & Egg Tacos", desc: "Soft shells, chipotle cream, crunchy lettuce, shredded chicken, pico de gallo, sour cream, coriander.", price: "390" },
      { name: "Hambantota Prawn Tacos", desc: "Soft shells, chipotle cream, lettuce, Sri Lankan sauce, grilled prawns, pico de gallo, coriander.", price: "410" },
      { name: "Chipotle Cottage Cheese Tacos", desc: "Soft shells, chipotle cream, cottage cheese, pico de gallo, sour cream, parmesan, coriander.", price: "370" },
      { name: "Spicy Shroom Tacos", desc: "Soft shells, chipotle cream, spicy creamy mushrooms, sour cream, cheddar, pico de gallo, coriander.", price: "380" },
    ],
  },
  {
    id: "between-breads",
    title: "Between Breads",
    tagline: "Layers of flavour between soft bread and melting memories.",
    items: [
      { name: "Hungover Chicken Burger", desc: "Crisp fried chicken, soft buns, spicy garlic mayo, lettuce, pickles.", price: "440" },
      { name: "Crispy Cottage Cheese Burger", desc: "Crisp fried cottage cheese, soft buns, spicy garlic mayo, lettuce, pickles.", price: "430" },
      { name: "Truffle Shroom Cheese Melt SW", desc: "Ciabatta, sautéed mushrooms, truffle oil, mozzarella, crunchy lettuce.", price: "450" },
      { name: "Smoked Chicken & Caramelized Onion SW", desc: "Ciabatta, smoked shredded chicken, garlic mayo, caramelized onions, lettuce, parmesan.", price: "440" },
      { name: "Classic Italian Club SW", desc: "Ciabatta, crunchy lettuce, tomatoes, onions, mozzarella.", price: "380" },
      { name: "Croque Monsieur SW", desc: "Pullman loaf, grilled ham, fried egg, parmesan.", price: "400" },
    ],
  },
  {
    id: "toasties",
    title: "Open Toasties",
    tagline: "Toasted just enough to hold everything you love.",
    items: [
      { name: "Thai Chicken Guac Toast", price: "380" },
      { name: "Hummus & Smoked Veggie Toast", price: "340" },
      { name: "Shroom & Avocado Toast", price: "350" },
      { name: "Green Tomato Bruschetta", price: "330" },
    ],
  },
  {
    id: "large-plates",
    title: "Large Plates",
    tagline: "Slow cooked with love.",
    items: [
      { name: "Wild Shroom Risotto", desc: "Shiitake, button and oyster mushrooms tossed with arborio rice, cream, herbs, paprika, parmesan.", price: "430" },
      { name: "Root Veggie Lasagna", desc: "Fresh veggies in rose sauce layered on pasta sheets with mozzarella, béchamel, baked to perfection.", price: "520" },
      { name: "Cottage Cheese Steak Poke Bowl", desc: "Grilled cottage cheese, pomodoro, sautéed veggies, lettuce, toasted seeds, micro greens.", price: "460" },
      { name: "Green or Red Thai Curry + Rice", desc: "Spicy thai curry, steamed rice, cucumbers. Add chicken or prawns.", price: "440" },
      { name: "Grilled Fish", desc: "Herb-grilled basa fillet, sautéed veggies, potato wedges, lemon caper butter sauce.", price: "520" },
      { name: "Prawns Newburg", desc: "Juicy prawns in rose sauce, herb pimento rice.", price: "570" },
      { name: "Herb Grilled Chicken + Brown Jus", desc: "Juicy chicken in brown jus with fresh herbs, potato wedges, sautéed veggies.", price: "470" },
      { name: "Kerala Chicken Roast", desc: "Signature Kerala dish with spicy masala, juicy chicken, onions, tomatoes, coriander, flaky paratha.", price: "520" },
      { name: "Butter Chicken + Steamed Rice", desc: "After Hrs signature butter chicken, steamed rice, kachumber.", price: "520" },
      { name: "Paneer Makhani + Steamed Rice", desc: "Juicy paneer in makhani gravy, steamed rice, kachumber.", price: "490" },
    ],
    footnote: "Add chicken 80 / prawns 160  ·  Malabar paratha 80  ·  Steamed rice 150",
  },
  {
    id: "desserts",
    title: "Desserts",
    tagline: "Sweet endings to long conversations.",
    items: [
      { name: "Lotus Luxe Cheesecake", desc: "Golden almond crumble base, velvet cream, caramelised Biscoff.", price: "300" },
      { name: "Dutch Chocolate Truffle", desc: "Decadent ganache layered on tender chocolate sponge — rich, velvety, indulgently refined.", price: "260" },
      { name: "Tiramisu", desc: "Layers of soft eggless ladyfingers soaked in espresso, wrapped in creamy mascarpone.", price: "290" },
    ],
  },
  {
    id: "hot-brews",
    title: "Hot Brews",
    tagline: "Warm hands, quiet thoughts and comfort in every pour.",
    items: [
      { name: "Espresso", price: "180" },
      { name: "Americano", price: "190" },
      { name: "Cappuccino", price: "220" },
      { name: "Cafe Latte", price: "230" },
      { name: "Flat White", price: "240" },
      { name: "Cafe Mocha", price: "250" },
      { name: "Hot Chocolate", price: "260" },
      { name: "Choco Pistachio Latte", price: "330" },
      { name: "Spanish Latte", price: "370" },
    ],
  },
  {
    id: "cold-brews",
    title: "Cold Brews",
    tagline: "Cool, bold and made for unhurried times.",
    items: [
      { name: "Iced Americano", price: "220" },
      { name: "Iced Mocha", price: "270" },
      { name: "Iced Latte", price: "250" },
      { name: "Iced Caramel", price: "270" },
      { name: "Blue Iced Latte", price: "290" },
      { name: "Classic Cold Coffee", price: "260" },
      { name: "Vietnamese Iced Coffee", price: "280" },
    ],
    footnote: "Almond milk 90  ·  Soy milk 50  ·  Flavours: Hazelnut, Tiramisu, Caramel, Irish, French Vanilla — 40",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Day" },
  { id: "breakfast", label: "Breakfast" },
  { id: "small-plates", label: "Small Plates" },
  { id: "salads", label: "Salads" },
  { id: "pasta", label: "Pasta" },
  { id: "pizza", label: "Pizza" },
  { id: "tacos", label: "Tacos" },
  { id: "between-breads", label: "Sandwiches" },
  { id: "toasties", label: "Toasties" },
  { id: "large-plates", label: "Large Plates" },
  { id: "desserts", label: "Desserts" },
  { id: "hot-brews", label: "Hot Brews" },
  { id: "cold-brews", label: "Cold Brews" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Story />
      <Showcase />
      <Menu />
      <Hours />
      <Visit />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="font-script text-xl md:text-2xl tracking-wider text-wine">
          After Hrs<span className="text-gold">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <a href="#story" className="hover:text-wine transition">Story</a>
          <a href="#menu" className="hover:text-wine transition">Menu</a>
          <a href="#visit" className="hover:text-wine transition">Visit</a>
        </nav>
        <a
          href="https://www.zomato.com/pune/after-hrs-viman-nagar"
          target="_blank"
          rel="noreferrer"
          className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] border border-wine text-wine px-4 py-2.5 hover:bg-wine hover:text-cream transition-colors"
        >
          Reserve
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <img
        src={heroInterior}
        alt="Candlelit interior of After Hrs restaurant"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

      <div className="relative h-full container-x flex flex-col justify-end pb-16 md:pb-24">
        <div className="max-w-3xl text-cream animate-fade-up">
          <p className="eyebrow text-gold mb-6">Est. 2025 · Viman Nagar, Pune</p>
          <h1 className="font-display font-light text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] tracking-tight">
            Every hour
            <br />
            hides a <em className="font-serif italic text-gold">story.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base md:text-lg text-cream/80 leading-relaxed font-light">
            A modern European restaurant where time slows down and flavours take over.
            Meticulously crafted plates, intimate lighting, and a kitchen that never quite closes.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#menu" className="bg-cream text-ink px-7 py-3.5 text-[11px] uppercase tracking-[0.25em] hover:bg-gold transition-colors">
              Explore Menu
            </a>
            <a href="#visit" className="border border-cream/40 text-cream px-7 py-3.5 text-[11px] uppercase tracking-[0.25em] hover:bg-cream/10 transition-colors">
              Find Us
            </a>
          </div>
        </div>

        <div className="hidden md:flex absolute right-12 bottom-24 flex-col items-end text-cream/80">
          <p className="eyebrow text-gold">Rated</p>
          <p className="font-display text-5xl mt-2">4.6</p>
          <p className="text-xs tracking-widest uppercase mt-1">106 Google reviews</p>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="py-28 md:py-40">
      <div className="container-x grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <div className="md:col-span-5">
          <img
            src={coffeeCraft}
            alt="Espresso poured into a vintage porcelain cup"
            loading="lazy"
            width={1200}
            height={1504}
            className="w-full h-[520px] md:h-[680px] object-cover"
          />
        </div>
        <div className="md:col-span-7 md:pl-8">
          <p className="eyebrow text-wine mb-6">— Our Story</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
            Nestled in the lanes of Viman Nagar,
            <em className="block italic text-wine mt-2">an unhurried evening waits.</em>
          </h2>
          <div className="hairline my-10 max-w-xs" />
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-xl">
            After Hrs is a love letter to slow living — dimly lit corners, vintage frames on cream walls,
            and a menu drawn from a continent of memories. From the first cappuccino at nine
            to the last glass of wine before midnight, every hour belongs to the room.
          </p>
          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            <Stat k="15h" v="Open daily" />
            <Stat k="60+" v="Plates on menu" />
            <Stat k="₹1500" v="For two" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="font-display text-3xl md:text-4xl text-wine">{k}</dt>
      <dd className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{v}</dd>
    </div>
  );
}

function Showcase() {
  return (
    <section className="bg-wine text-cream py-28 md:py-40 relative overflow-hidden">
      <div className="container-x">
        <div className="max-w-3xl mx-auto text-center">
          <p className="eyebrow text-gold">— The Kitchen</p>
          <h2 className="font-display italic text-4xl md:text-6xl mt-6 leading-[1.05]">
            Slow cooking, plated with intent.
          </h2>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-6 md:gap-10">
          <figure className="relative group overflow-hidden">
            <img src={foodSpread} alt="Plated truffle pasta and seasonal dishes" loading="lazy" width={1600} height={1200} className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover:scale-105" />
            <figcaption className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-ink/80 to-transparent">
              <p className="font-display italic text-xl">Truffle Wild Shroom Fettuccine</p>
            </figcaption>
          </figure>
          <figure className="relative group overflow-hidden">
            <img src={barDetail} alt="Brass lamp and decanter at the After Hrs bar" loading="lazy" width={1200} height={1504} className="w-full h-[420px] md:h-[560px] object-cover transition-transform duration-700 group-hover:scale-105" />
            <figcaption className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-ink/80 to-transparent">
              <p className="font-display italic text-xl">After dark, a quieter pour.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [active, setActive] = useState<string>("all");
  const visible = active === "all" ? MENU : MENU.filter((s) => s.id === active);

  return (
    <section id="menu" className="py-28 md:py-40">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto">
          <p className="eyebrow text-wine">— The Menu</p>
          <h2 className="font-display text-5xl md:text-7xl mt-6 leading-[1]">
            A meticulously
            <em className="italic text-wine"> crafted </em>
            carte.
          </h2>
          <p className="mt-6 text-muted-foreground">Prices in INR. Taxes as applicable.</p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-2 md:gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`text-[10px] md:text-[11px] uppercase tracking-[0.22em] px-4 py-2.5 border transition-colors ${
                active === c.id
                  ? "bg-wine text-cream border-wine"
                  : "bg-transparent text-foreground border-border hover:border-wine hover:text-wine"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-20 space-y-24">
          {visible.map((section) => (
            <MenuBlock key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuBlock({ section }: { section: MenuSection }) {
  return (
    <div id={section.id} className="scroll-mt-24">
      <header className="mb-10 border-b border-wine/30 pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h3 className="font-display text-3xl md:text-5xl italic text-wine tracking-tight">
            {section.title}
          </h3>
          <p className="font-serif italic text-base md:text-lg text-muted-foreground mt-2">
            {section.tagline}
          </p>
        </div>
        <span className="eyebrow text-gold">{String(MENU.findIndex(m=>m.id===section.id)+1).padStart(2,"0")} / {String(MENU.length).padStart(2,"0")}</span>
      </header>

      <ul className="grid md:grid-cols-2 gap-x-16 gap-y-8">
        {section.items.map((item) => (
          <li key={item.name} className="group">
            <div className="flex items-baseline gap-4">
              <h4 className="font-display text-xl md:text-2xl text-foreground tracking-wide uppercase">
                {item.name}
              </h4>
              <span className="flex-1 border-b border-dotted border-border translate-y-[-4px]" />
              <span className="font-display text-xl md:text-2xl text-wine tabular-nums">
                {item.price}
              </span>
            </div>
            {item.desc && (
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-prose">
                {item.desc}
              </p>
            )}
          </li>
        ))}
      </ul>

      {section.footnote && (
        <p className="mt-10 font-serif italic text-sm text-muted-foreground border-l-2 border-gold pl-4">
          {section.footnote}
        </p>
      )}
    </div>
  );
}

function Hours() {
  return (
    <section className="py-28 bg-card border-y border-border">
      <div className="container-x grid md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <p className="eyebrow text-wine">— Hours</p>
          <p className="font-display text-3xl mt-4">Open All Days</p>
          <p className="text-muted-foreground mt-2">9:00 AM — 12:00 AM</p>
        </div>
        <div>
          <p className="eyebrow text-wine">— Address</p>
          <p className="font-display text-3xl mt-4">Villa 8, Lane 13</p>
          <p className="text-muted-foreground mt-2">Konark Nagar, Mhada Colony,<br />Viman Nagar, Pune 411014</p>
        </div>
        <div>
          <p className="eyebrow text-wine">— Reservations</p>
          <p className="font-display text-3xl mt-4">+91 95116 06351</p>
          <p className="text-muted-foreground mt-2">Walk-ins welcome · Tables held 15 min.</p>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="py-28 md:py-40 bg-ink text-cream">
      <div className="container-x grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="eyebrow text-gold">— Visit</p>
          <h2 className="font-display text-5xl md:text-7xl italic mt-6 leading-[1]">
            Come for the food,
            <br />stay for the <span className="text-gold">hours.</span>
          </h2>
          <p className="mt-8 text-cream/70 max-w-md leading-relaxed">
            Book a table in advance for weekends and live-music evenings. We hold reservations for 15 minutes past the hour.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              { label: "Zomato", url: "https://www.zomato.com/pune/after-hrs-viman-nagar" },
              { label: "Swiggy Dineout", url: "https://www.swiggy.com" },
              { label: "EazyDiner", url: "https://www.eazydiner.com" },
              { label: "District", url: "https://district.in" },
            ].map((p) => (
              <a key={p.label} href={p.url} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-[0.22em] border border-cream/30 px-5 py-3 hover:bg-cream hover:text-ink transition-colors">
                {p.label}
              </a>
            ))}
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden border border-cream/20">
          <iframe
            title="After Hrs location"
            src="https://www.google.com/maps?q=After+Hrs+Viman+Nagar+Pune&output=embed"
            className="w-full h-full grayscale-[40%] contrast-110"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-cream/60 border-t border-cream/10 py-12">
      <div className="container-x flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-script text-2xl text-cream">After Hrs<span className="text-gold">.</span></p>
        <p className="text-xs uppercase tracking-[0.22em]">© {new Date().getFullYear()} After Hrs · Viman Nagar, Pune</p>
        <a href="https://instagram.com/afterhrs.pune" target="_blank" rel="noreferrer" className="text-xs uppercase tracking-[0.22em] hover:text-gold transition-colors">
          @afterhrs.pune
        </a>
      </div>
    </footer>
  );
}
