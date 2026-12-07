import type { PageData } from "./page-data";
import { SITE } from "./site";
import { HOME_SERVICES, HOME_AREAS, HUB_AREAS, HUB_SERVICES, TIER2_AREAS } from "./nav";

const CALL = "Call 07984 547185";

export const homePage: PageData = {
  path: "/",
  title: "Locksmith Peckham, Southwark | Lucky Locks | 07984 547185",
  meta: "Locksmith Peckham, Southwark, London SE15 — Lucky Locks, 24-hour emergency locksmith near you. Call 07984 547185 now — the locksmith comes to you.",
  h1: "Locksmith in Peckham, Southwark, London SE15",
  kind: "home",
  intro: [
    "Lucky Locks is the 24-hour emergency locksmith for Peckham, Southwark and South London, based in Peckham. Call 07984 547185.",
    "If you are locked out, your lock has stopped working, or you need the locks changed after a move, call now and tell us what has happened. The locksmith comes to you, explains the work before starting, and tests the lock with you before leaving.",
    "Lucky Locks has been the locksmith for Peckham since 2020. The business is run by Phillip Stevens, the locksmith who answers the phone and attends the jobs, so the person you describe the problem to is the person who turns up at your door. There is no call centre in between, and nothing you said on the phone has to be passed along to someone else.",
    "The locksmith works across Peckham, Nunhead, Camberwell, Denmark Hill, Walworth, Bermondsey, Elephant and Castle, Rotherhithe and Surrey Quays, as well as Croydon and the wider parts of South London. Wherever you are in those areas, the locksmith comes to you — there is no shop to visit, and you do not need to travel anywhere with a broken lock or a door that will not open.",
    "People call for all kinds of reasons: a key snapped in the lock, a door that will only lock from one side, a UPVC door that has dropped and will not lift the handle, new locks after a move, or a lock that has been forced and needs making safe. Whatever it is, describe it in your own words — you do not need to know the name of the lock or the part that has failed.",
    "Call for a fixed quote before work starts. Tell us what has happened with the lock or door, and the locksmith will explain the work and the price on the call, in plain language, before anything is agreed. If you are locked out now, call 07984 547185 straight away — the phone is answered around the clock.",
  ],
  sections: [
    {
      h: "What we do",
      p: [
        "Every job below is work Lucky Locks does for homes and businesses in Peckham, Southwark, London SE15 and the surrounding parts of South London. Choose the service that matches what has happened, or call 07984 547185 and describe it in your own words.",
      ],
      links: HOME_SERVICES,
    },
    {
      h: "Areas we cover",
      p: [
        "Lucky Locks is based in Peckham, and works across Peckham and the nearby parts of South East London. The locksmith comes to you — pick your area to see what the locksmith does there.",
      ],
      links: HOME_AREAS,
    },
    {
      h: "Locksmith near me in Peckham",
      p: [
        "When you search for a locksmith near me in Peckham, you want someone local — not a call centre in another part of the country, and not a number that passes you from one person to the next. Lucky Locks is based in Peckham itself, and the locksmith who takes your call is the locksmith who attends the job, whether you are in Peckham, Peckham Rye, Nunhead, Camberwell or the streets around them.",
        "Being near matters when you are locked out or a door will not lock. The locksmith is already in the area, so call 07984 547185, say where you are and what the door is doing, and the locksmith comes to you. The phone is answered 24 hours a day, there is no shop to visit, and there is no form to fill in.",
      ],
      links: [
        { href: "/emergency-locksmith-peckham/", anchor: "emergency locksmith in Peckham" },
        { href: "/key-cutting-peckham/", anchor: "key cutting in Peckham" },
        { href: "/lock-change-peckham/", anchor: "lock change in Peckham" },
      ],
    },
    {
      h: "How it works",
      p: [
        "Calling a locksmith should be straightforward, especially when you are standing outside your own front door. This is what happens when you call Lucky Locks on 07984 547185.",
      ],
      list: [
        "Call 07984 547185 and describe the problem in your own words — a lockout, a lock that has stopped working, or locks you want changed after a move — and tell us where you are and what kind of door it is, as far as you know.",
        "The locksmith comes to you, looks at the lock and the door first, and talks through what needs doing before anything is taken apart.",
        "You agree a fixed quote before work starts. The work is then done, and the lock, the handle and each key are tested with you before the locksmith leaves.",
      ],
    },
    {
      h: "What to have ready when you call",
      p: [
        "You do not need to know the make of your lock or the name of the part that has failed — that is the locksmith's job to work out once he is looking at the door. A few details on the call make the visit smoother, though, and they take less than a minute to give.",
      ],
      list: [
        "Where you are — the street and area, so the locksmith can find the right door, especially in a block of flats or a converted house.",
        "What kind of door it is — timber, UPVC or composite — and whether it is the front door, a back door or an internal door.",
        "What the lock is doing — turning without engaging, sticking when you turn the key, or not throwing the bolt at all.",
        "Whether anyone is locked in or out, and whether the door is the only way in — that changes what the locksmith brings and what he does first.",
      ],
    },
    {
      h: "What affects the cost",
      p: [
        "There is no single price for locksmith work, because no two jobs are the same. What you pay depends on what the job involves, and the locksmith talks through each part of it on the call, so you know what the price covers before any work starts.",
        "The kind of job is the first thing that shapes the price. Getting into a property you are locked out of, swapping a cylinder, mending the mechanism inside a UPVC door and fitting a smart lock are different kinds of work. Each one takes different parts and a different amount of time, so each one is priced on its own.",
        "The time of the visit matters too. A locksmith called out after midnight, on a Sunday or on a bank holiday is attending outside ordinary working hours, and that is reflected in the price. The locksmith will say so when you call, so the figure you agree is the figure for your visit, at your time.",
        "The parts the job needs are the next part of the price. A standard cylinder, a five-lever mortice lock, a multipoint gearbox or a smart lock are different parts with different costs, and the locksmith checks which one fits your door before quoting. How many locks and doors are involved matters as well — changing the locks on a front door and a back door is more work, and more parts, than changing one lock on its own.",
        "The door itself shapes the job as well. Timber, UPVC and composite doors each take their own kind of lock, and a door that has sagged on its hinges can mean extra work before a new lock will sit and turn as it should.",
      ],
    },
    {
      h: "How the work is done",
      p: [
        "When the locksmith looks at your lock, the first step is working out what has actually gone wrong. Sometimes a lock can be repaired — a worn cylinder, a latch that has slipped out of line, or a handle that has come loose. Sometimes repair is not the sensible choice, because the lock is too worn or too old to be trusted again, and replacing it is the better option. The locksmith will lay out both choices, explain why one suits your door and the other does not, and let you decide before any work starts.",
        "If you are locked out, the locksmith tries to open the door without damaging the lock first. Picking or bypassing a lock takes more patience than drilling it out, but it leaves your lock and your door as they were. Drilling is only used when the lock cannot be opened any other way, and the locksmith will say so before doing it.",
        "Before a new lock is fitted, the locksmith checks that it suits the door it is going on — the size, the fitting and the way the door closes — because a lock that does not fit properly will wear out or stop working again. Once the work is done, every door that was worked on is tested: the lock, the handle and each key, with you there, so you can see it working before the locksmith leaves.",
        "A new lock is only as good as the door it sits on, so the locksmith looks at the hinges and the frame as well as the lock itself. A door that has sagged will wear a new lock out again, so the alignment is put right first. Any mess made during the work is cleared up before the locksmith leaves.",
      ],
    },
    {
      h: "Why people call Lucky Locks",
      p: [
        "Your trusted local locksmith in Southwark, SE15 and South London. Locksmith since 2020, serving residential homeowners.",
        "Lucky Locks holds 5.0 out of 5 from 24 Google reviews. The business is based in Peckham, and the phone is answered 24 hours a day. There are no prices published on this site — call 07984 547185 and we will explain what the price covers on the call.",
      ],
    },
    {
      h: "What our customers say",
      p: [
        "These are real Google reviews of Lucky Locks. Read all 24 Google reviews on our reviews page.",
      ],
      links: [{ href: "/reviews/", anchor: "Read all 24 Google reviews" }],
    },
    {
      h: "Locksmith guides",
      p: [
        "Plain advice about locks, doors and keys, written by the locksmith who attends the jobs — what to do when you are locked out, what BS3621 means, and how to tell a real locksmith from a rogue one.",
      ],
      links: [
        { href: "/guides/locked-out-what-to-do/", anchor: "Locked out — what to do" },
        { href: "/guides/bs3621-explained/", anchor: "BS3621 locks, explained" },
        { href: "/guides/how-to-spot-a-rogue-locksmith/", anchor: "How to spot a rogue locksmith" },
      ],
    },
    {
      h: "Contact Lucky Locks",
      p: [
        "Phone: 07984 547185 — open 24 hours. Email: luckylocks914@gmail.com. The locksmith comes to you; there is no shop to visit.",
      ],
      links: [
        { href: "/contact/", anchor: "Contact Lucky Locks" },
        { href: "/about/", anchor: "About Lucky Locks" },
        { href: "/faq/", anchor: "Frequently asked questions" },
        { href: "/prices/", anchor: "What affects locksmith prices" },
      ],
    },
  ],
  faqs: [
    {
      q: "What does Lucky Locks do in Peckham?",
      a: "Lucky Locks is the 24-hour emergency locksmith for Peckham, Southwark, London SE15 — lockouts, lock changes, repairs, UPVC door locks, BS3621 locks, smart locks, key cutting, key safes, window locks, burglary repairs, safe opening and security systems. Call 07984 547185 and tell us what has happened.",
    },
    {
      q: "Where is Lucky Locks based?",
      a: "Lucky Locks is a mobile locksmith based in Peckham, Southwark, London SE15. The locksmith attends your home or business — you do not need to travel anywhere. Call 07984 547185 and tell us where you are in Peckham or South East London.",
    },
    {
      q: "Is Lucky Locks open 24 hours?",
      a: "Yes — Lucky Locks is open 24 hours, 7 days a week. The phone is answered at night, on weekends and on bank holidays for emergency locksmith work in Peckham, Southwark, London SE15. If you are locked out or a lock has broken, call 07984 547185.",
    },
    {
      q: "How do I book a locksmith in Peckham?",
      a: "You book by calling 07984 547185 — that is the only way to book. There is no online form and no messaging service. Tell us what has happened with the lock or door and where you are, and the locksmith will explain the next step and what the price covers.",
    },
    {
      q: "What does a locksmith visit cost in Peckham?",
      a: "This site publishes no prices. What a visit costs depends on the work needed, the lock and the door — call 07984 547185, describe the problem in your own words, and the locksmith will explain what the price covers on the call. The prices page explains each factor.",
    },
    {
      q: "Do you fit BS3621 locks in Peckham?",
      a: "Yes. Lucky Locks fits BS3621 locks in Peckham, Southwark, London SE15 — five-lever mortice locks for timber front doors. Call 07984 547185 and tell us about your door, and the locksmith will talk through the fitting and the price on the call.",
    },
    {
      q: "Is there a locksmith near me in Peckham?",
      a: "Yes — Lucky Locks is based in Peckham, Southwark, London SE15, and the locksmith covers Peckham, Peckham Rye, Nunhead, Camberwell and the nearby parts of South East London. Call 07984 547185, tell us the street and what the lock is doing, and the locksmith comes to you. The phone is answered 24 hours a day, and there is no shop to visit.",
    },
    {
      q: "Do you cover SE22 and East Dulwich as well as SE15?",
      a: "Yes — the SE22 streets around East Dulwich are covered too, from the same Peckham base as Peckham itself, Peckham Rye, Nunhead and Camberwell. Call 07984 547185 with the street name and what the lock is doing, and the locksmith comes to you from Peckham. The phone is answered 24 hours a day.",
    },
  ],
  related: [
    { href: "/emergency-locksmith-peckham/", anchor: "emergency locksmith in Peckham" },
    { href: "/services/", anchor: "All locksmith services" },
    { href: "/areas/", anchor: "See the areas we cover" },
  ],
  reviewTeaser: [0, 1, 2],
  crumbs: [],
};

export const servicesHub: PageData = {
  path: "/services/",
  title: "Locksmith Services in Peckham | Lucky Locks, 24 Hours",
  meta: "Locksmith services in Peckham, Southwark, London SE15 — lockouts, lock changes, repairs, UPVC and security systems. Call 07984 547185 today, open 24 hours.",
  h1: "Locksmith Services in Peckham, Southwark, London SE15",
  kind: "hub",
  intro: [
    "These are the locksmith services Lucky Locks offers in Peckham, Southwark, London SE15. Every service below is a live page — pick the one that matches what has happened, or call 07984 547185 and describe it in your own words.",
    "Nineteen services are listed below, covering the jobs homes and businesses in Peckham ask for most: getting back in when you are locked out, changing and repairing locks, UPVC door locks, BS3621 locks, smart locks, key cutting, key safes, window locks, burglary repairs, safe opening, and work for landlords and businesses. Every service has its own page with the detail of what the work involves.",
    "Call for a fixed quote before work starts. Whatever the service, the locksmith looks at the lock first, explains the work and the price on the call, and tests the lock with you before leaving. If you are not sure which service matches your problem, call 07984 547185 and describe it in your own words — you do not need to know the name of the service.",
  ],
  sections: [
    {
      h: "All locksmith services",
      p: [
        "Nineteen services, all carried out by Lucky Locks for homes and businesses in Peckham and South East London. If your job is not listed here, call 07984 547185 and ask — do not assume it is offered.",
      ],
      links: HUB_SERVICES,
    },
    {
      h: "How to choose the right service",
      p: [
        "Start with what has happened, not with the name of a service. The list below is grouped by the situation you are in, so find the one that sounds like yours.",
        "If you cannot get in, you need the emergency locksmith service. That covers being locked out of your home or business, a key that has snapped in the lock, or a lock that has failed with you on the wrong side of the door. Call 07984 547185 and tell us where you are.",
        "If the lock is stiff, sticking, or only works from one side, a repair is usually the first thing to look at. The lock repair page covers cylinders, latches and handles that have worn or slipped, and the UPVC door lock repair page covers multipoint mechanisms, gearboxes and handles on UPVC doors that will not lift or lock.",
        "If you have moved home, lost a set of keys, or want keys held by someone else to stop working, you need a lock change. The lock change page covers swapping the cylinder or lock so old keys no longer turn it. If the lock itself is worn out, damaged after a break-in, or too old to be trusted, a full lock replacement is the better choice — the replacement page explains the difference between changing a lock and replacing one.",
        "If you want a different kind of security, look at the specialist pages. BS3621 locks are the five-lever mortice locks fitted to timber front doors. Smart locks replace the key with a code, a card or a phone. Key safes hold a spare key outside the property, window locks secure windows that open, and the burglary repair page covers making a door safe again after it has been forced. For landlords and businesses there are pages for rental properties, commercial premises, new flats and safes.",
        "If none of these sounds like your situation, or your job covers more than one of them, call 07984 547185 and describe it. The locksmith will say which service fits, or whether the job needs a look first before anyone can say what it involves.",
      ],
    },
    {
      h: "Open 24 hours",
      p: [
        "Lucky Locks is open 24 hours, 7 days a week. That is the opening hours of the business — the phone is answered around the clock for emergency locksmith work in Peckham, Southwark, London SE15.",
      ],
    },
    {
      h: "What to do first",
      p: [
        "If you are locked out now, go to the emergency locksmith page or call 07984 547185 straight away. If a child or pet is locked in, call 999 first. For anything else, pick the service above that matches your lock or door, or call and describe the problem.",
      ],
      links: [
        { href: "/emergency-locksmith-peckham/", anchor: "Emergency locksmith in Peckham" },
        { href: "/contact/", anchor: "Contact Lucky Locks" },
      ],
    },
    {
      h: "The locksmith comes to you",
      p: [
        "Lucky Locks is based in Peckham. The locksmith attends your home or business in Peckham or South East London — there is no shop to visit.",
      ],
    },
  ],
  faqs: [],
  related: [
    { href: "/emergency-locksmith-peckham/", anchor: "emergency locksmith in Peckham" },
    { href: "/areas/", anchor: "Areas we cover around Peckham" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
  ],
  linkGrid: HUB_SERVICES,
  crumbs: [{ href: "/services/", anchor: "Services" }],
};

export const areasHub: PageData = {
  path: "/areas/",
  title: "Locksmith in Peckham, Southwark | Lucky Locks, SE15",
  meta: "Locksmith in Peckham, Southwark, London SE15 and nearby South East London areas. Call Lucky Locks on 07984 547185 today. Open 24 hours, 7 days a week.",
  h1: "Areas We Cover Around Peckham, Southwark, London SE15",
  kind: "hub",
  intro: [
    "Lucky Locks is a 24-hour emergency locksmith serving residential homeowners across Peckham, Southwark and South London. Call 07984 547185.",
    "The areas below are the places Lucky Locks covers around Peckham. Each area with its own page is linked; nearby areas are listed as plain text until their own pages are published.",
    "Lucky Locks is based in Peckham, in the London borough of Southwark, and works as a mobile locksmith — the locksmith attends your home or business, so there is no shop to visit. The areas below are the places around Peckham where the locksmith works, each with its own page. Call 07984 547185 and tell us where you are, and the locksmith will explain what happens next.",
    "Call for a fixed quote before work starts. Whatever area you are in, the price is agreed on the call before any work starts, and the finished work is tested with you — lock, handle and keys — before the locksmith leaves. Open 24 hours, 7 days a week, for homes and businesses across Peckham and South East London.",
    "The work covers homes and businesses alike — lockouts, changes, repairs, UPVC doors, BS3621 and smart locks, key cutting and the rest of the services listed on this site. Pick your area below to see what the locksmith does there.",
  ],
  sections: [
    {
      h: "Areas with their own page",
      p: [
        "Seventeen areas around Peckham, each with its own page covering the locksmith services available there, the postcode district, and the streets and stations nearby.",
      ],
      links: HUB_AREAS,
    },
    {
      h: "How coverage works",
      p: [
        "Coverage on this site works in two layers. The areas with their own page are the places the locksmith works in most often, and each page sets out the locksmith services available there. The nearby areas listed in plain text are places without a page of their own yet — they are named here so you can see them, not as a promise of a page to come.",
        "The areas run from Peckham itself out across Southwark and South East London, and as far as Croydon. Each area page covers the same locksmith services, so the work does not change from one area to the next — only where the locksmith is attending.",
        "If your area is not listed on this page at all, that does not mean the locksmith cannot attend. Call 07984 547185 and ask whether the locksmith can attend — tell us where you are and what has happened with the lock or door, and the locksmith will say whether the job can be taken on.",
        "Lewisham is named on this page in plain text, without a page of its own. If you are in Lewisham, call and ask whether the locksmith can attend.",
        "When you call, the locksmith will ask where you are and what has happened with the lock or door, and will explain what happens next. The locksmith attends your home or business, so there is nothing to travel to.",
        "It helps to have a few details ready when you call: where you are, what kind of door it is, and what has happened with the lock. There is no need to know the name of the lock or which part has failed — describe it in your own words and the locksmith will take it from there.",
      ],
    },
    {
      h: "Nearby areas",
      p: [
        `Other nearby areas include ${TIER2_AREAS.join(", ")}. These areas do not have their own pages yet. If you are in one of these areas, call 07984 547185 and ask whether the locksmith can attend.`,
      ],
    },
    {
      h: "Postcode districts",
      p: [
        "The areas above fall across the SE15, SE5, SE22, SE14, SE1, SE16, SE17 and CR0 postcode districts. No street address is published on this site. No full postcode is published for any customer address on this site.",
      ],
    },
    {
      h: "Service area map",
      p: [
        "The map below shows Peckham, South East London — the area Lucky Locks serves. It is a town-level map, showing the area served, not a single address. The locksmith comes to you; there is no shop to visit.",
      ],
    },
  ],
  faqs: [],
  related: [
    { href: "/services/", anchor: "Locksmith services in Peckham" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
  ],
  linkGrid: HUB_AREAS,
  map: true,
  crumbs: [{ href: "/areas/", anchor: "Areas We Cover" }],
};

export const aboutPage: PageData = {
  path: "/about/",
  title: "About Lucky Locks | Locksmith in Peckham, Southwark",
  meta: "About Lucky Locks — a 24-hour emergency locksmith serving Peckham and South London. Call 07984 547185 today. Locksmith since 2020, based in Peckham.",
  h1: "About Lucky Locks",
  kind: "about",
  intro: [
    "Lucky Locks is a 24-hour emergency locksmith for homes across Peckham, Southwark and South London, based in Peckham — emergency lockouts, lock changes and repairs, UPVC door locks, BS3621 and anti-snap locks, smart locks, key cutting, burglary repairs, safe opening and security systems. Call 07984 547185.",
  ],
  sections: [
    {
      h: "Your trusted local locksmith",
      p: [
        "Your trusted local locksmith in Southwark, SE15 and South London. Locksmith since 2020, serving residential homeowners.",
        "That is the business in its own words. Lucky Locks works for homeowners across Peckham, Southwark, London SE15 and the nearby parts of South London, as a mobile locksmith in Peckham rather than a call centre.",
      ],
    },
    {
      h: "The locksmith comes to you",
      p: [
        "Lucky Locks is based in Peckham. When you call, the locksmith attends your home or business — you do not need to travel anywhere, and walk-ins are not invited. Tell us where you are and what has happened with the lock or door, and we will explain what happens next.",
      ],
    },
    {
      h: "How the work is approached",
      p: [
        "Every job starts with looking at the lock and the door before anything is taken apart. A lock that will not turn, a door that will not lock and a key that will not come out can each have more than one cause, and the cause decides the work — so the locksmith finds the cause first and talks it through with you.",
        "Once the cause is clear, the locksmith sets out the choices in plain language: what can be repaired, what would need replacing, and why one makes more sense than the other for your door. If a repair would only hold for a short while, the locksmith will say so, and explain what replacing the lock would change.",
        "Call for a fixed quote before work starts. No work starts until you have picked the option you want and agreed the price for it. If the lock turns out to be something the locksmith cannot help with, that is said plainly on the call or at the door, rather than the work being started anyway.",
        "The work is done with the door and the frame in mind as well as the lock, because a new lock on a door that has dropped out of line will wear out again. When the work is finished, the lock, the handle and the keys are tested with you, and the work area is left as it was found. The old lock is shown to you before it is taken away, so you can see what was wrong with it.",
        "Lucky Locks has worked this way since 2020, as a mobile locksmith rather than a call centre. When you call 07984 547185, the person who answers is Phillip Stevens, the locksmith who attends the jobs and does the work — the same person who looks at the lock, explains the choices and tests the finished job with you.",
      ],
    },
    {
      h: "Not the hair sparkles brand",
      p: [
        "Lucky Locks is a locksmith and security company serving London, Croydon and South London since 2020 — not related to Lucky Locks hair sparkles. If you are looking for hair sparkles, that is a different business with a similar name; this website is for the locksmith.",
      ],
    },
    {
      h: "The locksmith",
      p: [
        "Lucky Locks is run by Phillip Stevens, the locksmith who attends the jobs. When you call 07984 547185, you speak to the locksmith who will do the work — not a call centre.",
      ],
    },
    {
      h: "Services",
      p: [
        "Nineteen locksmith services are offered. For homes: emergency lockouts, lock changes, lock repairs, UPVC door locks, bi-fold door locks, BS3621 locks, smart locks, key cutting, key safes and window locks. For landlords and businesses: burglary repairs, safe opening, landlord and commercial work, lock changes for new flats, CCTV and security system installation.",
      ],
      links: HUB_SERVICES,
    },
    {
      h: "Reviews",
      p: [
        "Lucky Locks holds 5.0 out of 5 from 24 Google reviews. The reviews are quoted in full, in the customers' own words, on the reviews page.",
      ],
      links: [{ href: "/reviews/", anchor: "Read all 24 Google reviews" }],
    },
  ],
  faqs: [],
  related: [
    { href: "/services/", anchor: "Locksmith services in Peckham" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
    { href: "/reviews/", anchor: "Reviews of Lucky Locks" },
  ],
  crumbs: [{ href: "/about/", anchor: "About Lucky Locks" }],
};

export const contactPage: PageData = {
  path: "/contact/",
  title: "Contact Lucky Locks in Peckham | Call 07984 547185",
  meta: "Contact Lucky Locks in Peckham, Southwark, London SE15 — call Lucky Locks on 07984 547185, open 24 hours, based in Peckham. Call any time, day or night.",
  h1: "Contact Lucky Locks",
  kind: "contact",
  intro: [
    "Call Lucky Locks on 07984 547185 — open 24 hours. The phone is the way to book; there is no online booking form and no messaging service on this site.",
    "Email: luckylocks914@gmail.com. The locksmith attends your home or business — walk-ins are not invited.",
  ],
  sections: [
    {
      h: "Phone first",
      p: [
        "Phone 07984 547185 any time — day or night, 7 days a week. Describe the problem and tell us where you are, and we will tell you the next step and what the price covers. Email luckylocks914@gmail.com is the other contact channel; for an emergency, call the phone number.",
      ],
    },
    {
      h: "Getting to you",
      p: [
        "Tell us where you are in Peckham or South East London and the locksmith comes to you. The business is based in Peckham, SE15, close to Peckham Rye and Queens Road Peckham, and works across Peckham, Nunhead, Camberwell, East Dulwich, New Cross, Old Kent Road, Walworth, Bermondsey and Elephant & Castle.",
      ],
    },
    {
      h: "Service area map",
      p: [
        "The map below is a town-level map of Peckham, South East London — the area Lucky Locks serves. It shows the area, not a single address.",
      ],
    },
    {
      h: "What to tell us when you call",
      p: [
        "What has happened with the lock or door, where you are, and what proof you have ready that the property is yours. The locksmith will ask for proof that you are entitled to entry — have ID or a document with your name and the address ready if you can.",
      ],
    },
    {
      h: "Legal pages",
      p: [
        "Read how Lucky Locks handles your personal information, and the terms for using this website.",
      ],
      links: [
        { href: "/privacy-policy/", anchor: "Privacy Policy" },
        { href: "/terms/", anchor: "Terms and Conditions" },
      ],
    },
  ],
  faqs: [],
  related: [
    { href: "/services/", anchor: "Locksmith services in Peckham" },
    { href: "/areas/", anchor: "Areas we cover around Peckham" },
    { href: "/faq/", anchor: "Frequently asked questions" },
  ],
  map: true,
  crumbs: [{ href: "/contact/", anchor: "Contact Lucky Locks" }],
};

export { CALL };

export const faqPage: PageData = {
  path: "/faq/",
  title: "Locksmith FAQs in Peckham | Lucky Locks, Southwark",
  meta: "Locksmith questions answered for Peckham, Southwark, London SE15 — costs, lockouts, BS3621, UPVC and smart locks. Call 07984 547185 today, open 24 hours.",
  h1: "Frequently Asked Questions",
  kind: "faq",
  intro: [
    "The questions below are answered from the confirmed facts for Peckham, Southwark, London SE15. For anything else, call 07984 547185 — open 24 hours.",
  ],
  sections: [
    {
      h: "More detail",
      p: [
        "Each answer below is the short version. The service pages carry the full detail — lock changes, lock replacements, BS3621 locks, UPVC door locks and smart locks each have their own page with their own questions answered.",
      ],
      links: [
        { href: "/lock-change-peckham/", anchor: "lock change in Peckham" },
        { href: "/lock-replacement-peckham/", anchor: "lock replacement in Peckham" },
        { href: "/bs3621-locks-peckham/", anchor: "BS3621 locks" },
        { href: "/upvc-door-lock-repair-peckham/", anchor: "UPVC door lock repair" },
        { href: "/smart-lock-installation-peckham/", anchor: "smart lock installation" },
      ],
    },
  ],
  faqs: [
    {
      q: "Which locksmith services can I book with Lucky Locks?",
      a: "Emergency lockouts, lock changes and replacements, lock repairs, UPVC door lock repair, BS3621 locks, smart locks, key cutting, key safes, window locks, burglary repairs, safe opening, landlord and commercial work, and security system installation — all bookable by calling 07984 547185. Tell us what has happened with the lock or door.",
    },
    {
      q: "What is the address for Lucky Locks?",
      a: "There is no street address to visit — Lucky Locks is a mobile locksmith. The locksmith comes to you, so there is no need to travel. Call 07984 547185, tell us where you are, and we will explain what happens next.",
    },
    {
      q: "Can I call a locksmith at night in Peckham?",
      a: "Yes. Lucky Locks is open 24 hours, 7 days a week, so you can call at night, on a weekend, or on a bank holiday. Call 07984 547185 and tell us what has happened with the lock or door. If a child or pet is locked in, call 999 first.",
    },
    {
      q: "How do I arrange a locksmith visit?",
      a: "You arrange a visit by calling 07984 547185. There is no online booking form — tell us what has happened, tell us where you are in Peckham or South East London, and the locksmith will tell you what happens next and what the price covers.",
    },
    {
      q: "What affects the price of locksmith work in Peckham?",
      a: "The price depends on the work needed, the lock and the door, and the time of the call. No prices are published on this site — call 07984 547185, describe the problem, and we will explain what the price covers when you call. The prices page explains each factor in plain language.",
    },
    {
      q: "Do you change locks for people who have just moved home?",
      a: "Yes. Changing the locks after a move is one of the most common reasons people call Lucky Locks in Peckham. Call 07984 547185, tell us you have just moved in, and the locksmith will talk through the work and the price on the call.",
    },
    {
      q: "Do you repair UPVC door locks?",
      a: "Yes. Lucky Locks repairs UPVC door locks in Peckham, Southwark, London SE15 — multipoint locks, gearboxes, cylinders and handles on UPVC doors. Call 07984 547185 and tell us what the door is doing, and we will explain what we find when we arrive.",
    },
    {
      q: "Do you install smart locks in Peckham?",
      a: "Yes. Lucky Locks installs smart locks in Peckham, Southwark, London SE15 — call 07984 547185 and describe your door and what you want the lock to do, and the locksmith will set out the fitting and the price on the call.",
    },
  ],
  related: [
    { href: "/services/", anchor: "Locksmith services in Peckham" },
    { href: "/prices/", anchor: "What affects locksmith prices" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
  ],
  crumbs: [{ href: "/faq/", anchor: "Frequently Asked Questions" }],
};

export const pricesPage: PageData = {
  path: "/prices/",
  title: "Locksmith Prices Peckham | Lucky Locks | 07984 547185",
  meta: "What affects the price of a locksmith in Peckham, Southwark, London SE15? No prices are published until real figures exist. Call 07984 547185 today.",
  h1: "What Affects the Price of a Locksmith in Peckham?",
  kind: "prices",
  intro: [
    "No prices are published on this page. Call 07984 547185 for a quote on the phone.",
    "The price of locksmith work is not one figure. It depends on the job, the lock and the door — and until real prices exist in writing, this page explains the factors honestly instead of publishing figures that would be guesses.",
  ],
  sections: [
    {
      h: "The work needed",
      p: [
        "The biggest factor is what the work actually involves. Opening a door you are locked out of, changing a cylinder, replacing a worn lock, repairing a multipoint UPVC mechanism and fitting a smart lock are different jobs with different parts and different amounts of work. The locksmith looks at the lock first, then goes through the work and the price on the call.",
      ],
    },
    {
      h: "The lock and the door",
      p: [
        "The type of lock matters — a standard cylinder, a five-lever mortice lock to BS3621, a multipoint UPVC lock or a smart lock each involve different parts. The door matters too: timber, UPVC and composite doors take different locks and different fitting work. A door that has dropped out of line can also add work, because the lock will wear out again unless the alignment is put right.",
      ],
    },
    {
      h: "The time of the call",
      p: [
        "When you call can affect the price. Work in the middle of the night or on a bank holiday is different from work in the middle of a weekday. This page does not publish any figure for that — call 07984 547185, describe the problem, and we will explain what the price covers on the call.",
      ],
    },
    {
      h: "Why one job costs more than another",
      p: [
        "Two locksmith jobs are rarely the same price, and the reason is rarely a single thing. The price of a job is made up of the work itself, the parts it needs, the time it is done at and how much of the property is involved — and the locksmith goes over each of those parts on the call, so the quote you agree is for your job, not a figure taken from a list.",
        "The work itself is the starting point. Getting back into a property, swapping a cylinder, mending a mechanism and fitting a lock that was never there before are all different kinds of work, and they take different amounts of time and different tools. A job that needs a door taken apart to reach the mechanism inside is a bigger job than one where the fault sits in the cylinder alone.",
        "Parts are the next part of the price. Locks are not all alike: a plain cylinder, a five-lever mortice lock, a gearbox for a multipoint door and a smart lock are different pieces of hardware, and each one is matched to the door it goes on. Where more than one lock or door is involved — a front door and a back door, or every external door in a house — the parts and the work add up together.",
        "The time of the visit plays a part as well. A call answered after midnight, on a Sunday or on a bank holiday is a call answered outside ordinary hours, and the locksmith will say how that is reflected in the price when you call. Complexity plays a part too: a door that has dropped, a frame that has moved or a lock that has been forced can turn a straightforward job into one that needs more work before the lock will sit right.",
      ],
    },
    {
      h: "Call for a quote on the phone",
      p: [
        "Say what has happened with the lock or door, tell us where you are, and the locksmith will explain exactly what the price covers on the call before any work starts. We will explain what we have done in plain language and test the lock with you before we leave.",
      ],
    },
    {
      h: "The call-out fee, explained",
      p: [
        "A call-out fee is what you pay for a locksmith to come to you. What it covers, and the questions to ask before a locksmith sets off, are explained on the call-out fee page. No figure is published anywhere on this site, because no figure exists in writing yet.",
      ],
      links: [{ href: "/locksmith-call-out-fee/", anchor: "Locksmith call-out fee explained" }],
    },
    {
      h: "Services whose prices vary most",
      p: [
        "The pages below are the services where the price factors above matter most. Each one explains what the work involves, without publishing a figure.",
      ],
      links: [
        { href: "/lock-change-peckham/", anchor: "lock change in Peckham" },
        { href: "/lock-replacement-peckham/", anchor: "lock replacement" },
        { href: "/upvc-door-lock-repair-peckham/", anchor: "UPVC door lock repair" },
        { href: "/emergency-locksmith-peckham/", anchor: "emergency locksmith" },
        { href: "/bs3621-locks-peckham/", anchor: "BS3621 locks" },
        { href: "/smart-lock-installation-peckham/", anchor: "smart lock installation" },
      ],
    },
  ],
  faqs: [
    {
      q: "How much does a locksmith cost in Peckham?",
      a: "This page publishes no prices. The price depends on the work needed, the lock and the door — call Lucky Locks on 07984 547185, describe the problem, and the locksmith will explain what the price covers on the call. The factors behind the price are explained on this page.",
    },
    {
      q: "What affects the price of a lock change?",
      a: "The price of a lock change depends on the type of lock, the door it fits, and how many locks need changing. A standard cylinder change and a BS3621 mortice lock change are different jobs. Call 07984 547185, tell us about your door, and we will explain what the price covers on the call.",
    },
    {
      q: "What affects the price of a lock repair?",
      a: "The price of a lock repair depends on what has failed — a stiff cylinder, a worn gearbox in a UPVC door, or a lock that has dropped out of line are different repairs. The locksmith looks at the lock first, then explains what the repair involves and what the price covers on the call.",
    },
    {
      q: "How do I get a quote from Lucky Locks?",
      a: "Call Lucky Locks on 07984 547185 and describe what has happened with the lock or door. Tell us where you are in Peckham or South East London. The locksmith will talk through the work and the price on the call before any work starts.",
    },
    {
      q: "Why are there no prices on this website?",
      a: "Because no real prices exist in writing yet, and publishing figures that are guesses would mislead you. Until real prices are confirmed, this page explains the factors that affect the price honestly. Call 07984 547185 for a quote on the phone for your job.",
    },
  ],
  related: [
    { href: "/lock-change-peckham/", anchor: "lock change in Peckham" },
    { href: "/lock-repair-peckham/", anchor: "lock repair in Peckham" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
  ],
  crumbs: [{ href: "/prices/", anchor: "Prices" }],
};

export const reviewsPage: PageData = {
  path: "/reviews/",
  title: "Lucky Locks Reviews | Locksmith Peckham, Southwark, SE15",
  meta: "Read 24 real Google reviews of Lucky Locks, locksmith in Peckham, Southwark, London SE15 — 5.0 out of 5. Call 07984 547185 today, open 24 hours.",
  h1: "Reviews of Lucky Locks",
  kind: "reviews",
  intro: [
    "These are 24 real Google reviews of Lucky Locks — 5.0 out of 5.",
    "Every review below is quoted in the customer's own words, newest first. Seven of the reviews were cut short in the original listing — those are shown exactly as supplied and have not been completed. The times and prices mentioned inside the reviews are the customers' own words, not promises made by the business.",
  ],
  sections: [
    {
      h: "Review us on Google",
      p: [
        "If Lucky Locks has helped you, you can leave a review on Google. Call 07984 547185 if you need a locksmith in Peckham, Southwark, London SE15.",
      ],
      links: [{ href: "/contact/", anchor: "Contact Lucky Locks" }],
    },
  ],
  faqs: [],
  related: [{ href: "/contact/", anchor: "Contact Lucky Locks" }],
  crumbs: [{ href: "/reviews/", anchor: "Reviews of Lucky Locks" }],
};

export const privacyPage: PageData = {
  path: "/privacy-policy/",
  title: "Privacy Policy | Lucky Locks, Locksmith Peckham, SE15",
  meta: "How Lucky Locks handles your personal information when you contact us in Peckham, Southwark, London SE15. Read the full privacy policy here.",
  h1: "Privacy Policy",
  kind: "legal",
  intro: [
    "This page explains how Lucky Locks handles your personal information when you contact us. It is written in plain language. If anything here is unclear, call 07984 547185 or email luckylocks914@gmail.com.",
  ],
  sections: [
    {
      h: "Who runs this site",
      p: [
        "This website is run by Lucky Locks, a mobile locksmith based in Peckham, Southwark, London SE15, United Kingdom. Phone: 07984 547185. Email: luckylocks914@gmail.com.",
      ],
    },
    {
      h: "What we collect when you call",
      p: [
        "When you call us, we collect the phone number you call from and the details you give us about the lock or door — what has happened, where you are, and anything else you tell us so we can arrange the locksmith visit. We collect this information to arrange the visit and for nothing else stated here.",
      ],
    },
    {
      h: "What this site does not collect",
      p: [
        "This site has no account system, no login, no payment page and no contact form. It does not collect payment details, and it does not collect information through a form submission, because no form is built on this site.",
      ],
    },
    {
      h: "Cookies and measurement",
      p: [
        "This site uses Google Tag Manager to manage the measurement tags on the site. Those tags may set cookies on your device to count visits and see which pages are used, so we can understand how people find and use the website. The site does not use advertising cookies. No cookie banner or consent choice is offered on this site as shipped — that decision has not been made yet, and this page will be updated if one is added.",
        "Your browser can delete cookies or block them. If you block cookies, the site will still work — the phone number, address and service pages do not depend on cookies.",
      ],
    },
    {
      h: "Who we share information with",
      p: [
        "We do not sell your personal information. Information you give us on the phone is used to arrange your locksmith visit and is not shared with anyone else except where the law requires it.",
      ],
    },
    {
      h: "Contact us about your information",
      p: [
        "If you have a question about your personal information, or you want to ask what information we hold about you, call 07984 547185 or email luckylocks914@gmail.com. We will answer in plain language.",
      ],
    },
  ],
  faqs: [],
  related: [
    { href: "/terms/", anchor: "Terms and Conditions" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
  ],
  crumbs: [{ href: "/privacy-policy/", anchor: "Privacy Policy" }],
};

export const termsPage: PageData = {
  path: "/terms/",
  title: "Terms & Conditions | Lucky Locks, Locksmith Peckham",
  meta: "The terms for using www.locksmithpeckham.co.uk and calling Lucky Locks, locksmith in Peckham, Southwark, London SE15. Read the full terms here.",
  h1: "Terms and Conditions",
  kind: "legal",
  intro: [
    "These are the terms for using www.locksmithpeckham.co.uk and for calling Lucky Locks. They are written in plain language. If anything here is unclear, call 07984 547185 or email luckylocks914@gmail.com.",
  ],
  sections: [
    {
      h: "Using this website",
      p: [
        "This website is provided by Lucky Locks, a mobile locksmith based in Peckham, Southwark, London SE15, United Kingdom. You may use it to find out about our locksmith services and to call us. You must not use it in a way that breaks the law, or to try to damage or disrupt the site.",
      ],
    },
    {
      h: "Our services",
      p: [
        "Lucky Locks offers emergency locksmith work, lockouts, lock changes and replacements, lock repairs, UPVC door lock repair, BS3621 locks, smart lock installation, key cutting, key safe installation, window locks, burglary repair, safe opening, landlord and commercial locksmith work, and security system installation in Peckham, Southwark, London SE15 and nearby South East London.",
      ],
    },
    {
      h: "How work is agreed",
      p: [
        "When you call, describe what has happened with the lock or door and tell us where you are. First the locksmith looks at the lock, then sets out the work and the price on the call. Work only starts once you have agreed to it. The lock, handle and keys are tested with you before the locksmith leaves.",
      ],
    },
    {
      h: "Proof of ownership",
      p: [
        "The locksmith will ask for proof that you are entitled to entry before opening a door or a safe. Have your ID or a document with your name and the address to hand if you can. If a child or pet is locked in, call 999 first.",
      ],
    },
    {
      h: "Prices",
      p: [
        "No prices are published on this website. Call 07984 547185 for a quote on the phone. We will explain what the price covers on the call before any work starts.",
      ],
    },
    {
      h: "Accuracy of this site",
      p: [
        "We take care to keep the information on this site accurate, but it is general information about our services, not advice about your specific lock or door. If anything on this site differs from what the locksmith tells you on the call, the call is the correct version.",
      ],
    },
    {
      h: "Contact",
      p: [
        "Lucky Locks — mobile locksmith, Peckham, Southwark, London SE15. Phone: 07984 547185. Email: luckylocks914@gmail.com. Open 24 hours.",
      ],
    },
  ],
  faqs: [],
  related: [
    { href: "/privacy-policy/", anchor: "Privacy Policy" },
    { href: "/contact/", anchor: "Contact Lucky Locks" },
  ],
  crumbs: [{ href: "/terms/", anchor: "Terms and Conditions" }],
};
