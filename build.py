import re, html
TIKTOK = "https://www.tiktok.com/@plushplanet_zm"
PRODUCTS = [("gojo","Gojo"),("kitty","Hello Kitty"),("stitch","Stitch"),("cow","Cow"),("chick","Chick"),("avocado","Avocado"),("bunny","Bunny"),("alien","Alien")]
NAV = [("shop","shop.html"),("about","about.html"),("collections","collections.html"),("tiktok",TIKTOK),("contact","contact.html"),("cart","cart.html")]

def nav_links(current=None, mobile=False):
    out=[]
    for label,href in NAV:
        ext = href.startswith("http")
        attrs = ' target="_blank" rel="noopener" class="ext"' if ext else ''
        cur = ' aria-current="page"' if href==current else ''
        out.append(f'<a href="{href}"{attrs}{cur}>{label}</a>')
    return "".join(out)

def nav_block(current=None):
    links = nav_links(current)
    return f'<nav class="hero-nav" aria-label="Main">{links}</nav><details class="mnav"><summary>menu</summary><div>{links}</div></details>'

def head(title, desc, extra_js=()):
    js = "".join(f'<script src="js/{j}" defer></script>' for j in extra_js)
    return f'''<!DOCTYPE html>
<html lang="en" data-theme="cow">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#F4EDE4">
<link rel="preload" href="fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">
{js}
</head>
<body>
<div class="demo-banner"><strong>Concept Demo</strong> Website concept for Plush Planet. Content is illustrative.</div>
'''

def dock(current=None, page=False):
    # floating glass pill: appears after the page has scrolled a little
    bar = ''
    if page:
        links = nav_links(current)
        bar = ('<div class="topbar"><a href="index.html" class="logo">plush<small>planet</small></a>'
               '<nav class="hero-nav" aria-label="Main">' + links + '</nav>'
               '<details class="mnav"><summary>menu</summary><div>' + links + '</div></details></div>\n')
    links = nav_links(current)
    pill = ('<header class="dock"><a href="index.html" class="logo">plush<small>planet</small></a>'
            '<nav class="hero-nav" aria-label="Floating">' + links + '</nav>'
            '<details class="mnav"><summary>menu</summary><div>' + links + '</div></details></header>\n')
    return bar + pill

def footer():
    links = "".join(f'<a href="{h}"' + (' target="_blank" rel="noopener"' if h.startswith("http") else '') + f'>{l}</a>' for l,h in NAV)
    lineup = [("cow",1.0),("chick",.82),("stitch",1.02),("bunny",1.08),("gojo",1.0),("avocado",.92),("kitty",1.0),("alien",.84)]
    names = dict(PRODUCTS)
    pl = "".join(f'<a class="foot-pl" style="--s:{s}" href="shop.html#{i}" aria-label="See {names[i]} in the shop"><img src="img/big-{i}.webp" alt="" loading="lazy"></a>' for i,s in lineup)
    return f'''<footer class="foot">
<div class="wrap foot-top"><div><h2>Come say hi.</h2><p>See the plushies in action on TikTok.</p></div>
<a class="foot-btn" href="{TIKTOK}" target="_blank" rel="noopener">Follow @plushplanet_zm <i style="font-style:normal">&rarr;</i></a></div>
<div class="foot-stage"><div class="foot-line">{pl}</div></div>
<div class="foot-bar"><div class="wrap">
<a href="index.html" class="logo">plush<small>planet</small></a>
<nav aria-label="Footer">{links}</nav>
<span class="fine">&copy; 2026 Plush Planet. Crafted with care.</span>
</div></div>
</footer>
</body>
</html>
'''

def pcard(pid, name, meta=None):
    m = f'<span class="pcard-meta">{meta}</span>' if meta else ''
    return f'<a class="pcard" id="{pid}" href="shop.html#{pid}"><div class="pcard-img"><img src="img/card-{pid}.webp" alt="{name} plushie" loading="lazy"></div><span class="pcard-name">{name}</span>{m}</a>'

# ---------- home ----------
def home():
    h = open('/home/claude/work/index.hero-backup.html').read()
    hero = re.search(r'<section class="hero">.*?</section>', h, re.S).group(0)
    hero = hero.replace('<a href="#" class="logo">','<a href="index.html" class="logo">')
    hero = re.sub(r'<nav class="hero-nav">.*?</nav>', nav_block(), hero, flags=re.S)
    hero = hero.replace('<a href="https://www.tiktok.com/@plushplanet_zm" target="_blank" rel="noopener" class="hero-cta">','<a href="shop.html" class="hero-cta">')
    hero = hero.replace('<a href="#">our philosophy</a>','<a href="about.html">our philosophy</a>')
    def chip(name, val, label, checked=False):
        c = ' checked' if checked else ''
        return f'<label class="chip"><input type="radio" name="{name}" value="{val}"{c}><span>{label}</span></label>'
    who = "".join(chip("who",v,l,i==0) for i,(v,l) in enumerate([("me","Me"),("friend","A friend"),("partner","My partner"),("little","A little one")]))
    vibe = "".join(chip("vibe",v,l,i==0) for i,(v,l) in enumerate([("calm","Soft and calm"),("playful","Sunny and silly"),("iconic","Iconic characters")]))
    finder = f'''<section class="section finder" id="finder" data-theme="cow" aria-labelledby="finder-h">
<div class="wrap finder-grid">
<h2 id="finder-h" class="finder-head">Find your plushie.</h2>
<form class="finder-qs" onsubmit="return false">
<fieldset class="q"><legend>Who is it for?</legend><div class="chips">{who}</div></fieldset>
<fieldset class="q"><legend>What is the vibe?</legend><div class="chips">{vibe}</div></fieldset>
</form>
<div class="finder-result" aria-live="polite">
<div class="finder-stage"><img id="f-img" src="img/big-cow.webp" alt="Cow plushie"></div>
<div class="finder-copy"><h3 id="f-name">Cow</h3><p id="f-line">The calm one. Round, soft and ready for the longest hug.</p><a class="finder-link" id="f-link" href="shop.html#cow">See Cow in the shop <i style="font-style:normal">&rarr;</i></a></div>
</div>
</div>
</section>'''
    sizes = '''<section class="section"><div class="wrap split split--flip">
<div class="px"><img class="px-left" src="img/avocado-set.webp" alt="Three avocado plushies in small, medium and large sizes on a white shelf" loading="lazy"></div>
<div>
<h2>Pick your size.</h2>
<p class="lead">Some plushies come in more than one size, like these avocados. Ask us what is in stock and we will tell you which fits your arms.</p>
<!-- assumed: size names only. Real measurements to be added by the shop -->
<ul class="occ"><li><b>Small</b><span>Fits in a bag</span></li><li><b>Medium</b><span>A proper armful</span></li><li><b>Large</b><span>The big hug</span></li></ul>
<span class="note" style="margin-top:0">Placeholder: sizes in cm to be added</span>
</div></div></section>'''
    gifts = f'''<section class="section" style="padding-top:0"><div class="wrap split">
<div class="px px--wide"><img src="img/holiday-shelf.webp" alt="Polar bear, penguin and reindeer plushies in red Santa hats on a white shelf" loading="lazy"></div>
<div>
<h2>Gifts that hug back.</h2>
<!-- assumed offer: help choosing a gift over message -->
<p class="lead">Not sure what to get? Tell us who it is for and we will help you choose.</p>
<ul class="occ"><li><b>Birthdays</b><span>A friend for every age</span></li><li><b>Anniversaries</b><span>Something soft to keep</span></li><li><b>Graduation</b><span>A friend for the next chapter</span></li><li><b>Just because</b><span>No reason needed</span></li><li><b>Sorry</b><span>Says it better than words</span></li></ul>
<a class="btn" href="{TIKTOK}" target="_blank" rel="noopener">Ask us for a pick <i style="font-style:normal">&rarr;</i></a>
</div></div></section>'''
    facts = f'''<section class="section" style="padding-top:0"><div class="wrap"><div class="facts">
<div class="fact"><h3>Delivery in Lusaka</h3><p>We bring it to you. <span class="tbc">areas and times to confirm</span></p></div>
<div class="fact"><h3>Order by message</h3><p>Send us a message on TikTok at @plushplanet_zm.</p></div>
<div class="fact"><h3>Payment</h3><p>Ways to pay will be listed here. <span class="tbc">to confirm</span></p></div>
<div class="fact"><h3>New arrivals</h3><p>Follow us on TikTok to see new friends first.</p></div>
</div></div></section>'''
    shelf = '<section class="section"><div class="wrap"><div class="section-head"><h2>The whole shelf</h2><a class="link-arrow" href="shop.html">view the shop &rarr;</a></div><div class="pgrid">' + "".join(pcard(p,n) for p,n in PRODUCTS) + '</div></div></section>'
    order = f'''<section class="section" style="padding-top:0"><div class="wrap split split--flip">
<div class="px"><img src="img/gift-bunny.webp" alt="Grey bunny plushie sitting in an open cardboard box" loading="lazy"></div>
<div>
<h2>From our shelf to your door.</h2>
<p class="lead">Found a favourite? Message us and we will arrange delivery in Lusaka.</p>
<!-- assumed ordering steps: confirm with the shop -->
<ol class="steps"><li>Pick your plushie.</li><li>Message us on TikTok.</li><li>We bring it to you in Lusaka.</li></ol>
<a class="btn" href="{TIKTOK}" target="_blank" rel="noopener">Message us on TikTok <i style="font-style:normal">&rarr;</i></a>
</div></div></section>'''
    page = head("Plush Planet - Kawaii Plushies in Lusaka","Kawaii-style plushies in Lusaka. Smooth, squishy and impossibly cute, each one hand-picked for quality and character.",("hero.js","finder.js","site.js"))
    page += dock(page=False) + hero + "\n<main>" + shelf + finder + sizes + gifts + order + facts + "</main>\n" + footer()
    open('index.html','w').write(page)

def subpage(fname, title, desc, h1, lead, body, note=None, current=None):
    n = f'<span class="note">{note}</span>' if note else ''
    p = head(f"{title} - Plush Planet", desc, ("site.js",)) + dock(current, page=True)
    p += f'<main><div class="page-head"><h1>{h1}</h1><p>{lead}</p>{n}</div><div class="wrap page-body">{body}</div></main>\n' + footer()
    open(fname,'w').write(p)

def pages():
    shop_body = '<div class="pgrid">' + "".join(pcard(p,n,'Price to be added') for p,n in PRODUCTS) + '</div>'
    subpage('shop.html','Shop','Browse the Plush Planet plushies.','Shop','Every plushie on the shelf. Pick a favourite and message us on TikTok to order.',shop_body,'Placeholder page: catalogue and prices to be added','shop.html')
    colls = [
      ("Characters","3 plushies","card-gojo","#3D4580"),
      ("Little friends","5 plushies","card-cow","#E1D4C5"),
      ("Gifts","Coming soon","gift-bunny","#F6C6D0"),
    ]
    cb = '<div class="colls">' + "".join(
      f'<a class="coll" style="--bg:{bg}" href="shop.html"><div class="coll-img"><img src="img/{img}.webp" alt="" loading="lazy"></div><h2>{t}</h2><span>{s}</span></a>'
      for t,s,img,bg in colls) + '</div>'
    # light text on dark first tile
    cb = cb.replace('style="--bg:#3D4580"','style="--bg:#3D4580;color:#EEF1FF"')
    subpage('collections.html','Collections','Plush Planet collections.','Collections','Ways to browse the shelf. More collections will be added here.',cb,'Placeholder page: collections to be confirmed','collections.html')
    about = '''<div class="split"><div class="px"><img src="img/about-flatlay.webp" alt="Plushies laid out on a pale surface: avocado, cow, bunny, chick, penguin, cat and dino" loading="lazy"></div>
<div><h2 style="font-size:clamp(2.2rem,4.4vw,3.6rem);margin-bottom:18px">Soft friends that feel like home.</h2>
<p class="lead">Plush Planet is an online shop in Lusaka for kawaii-style plushies: smooth, squishy and impossibly cute, each one hand-picked for quality and character.</p>
<p class="lead">We believe in creating with heart and intention.</p></div></div>'''
    subpage('about.html','About','About Plush Planet.','About','The shop, in a few lines.',about,'Placeholder page: replace with the shop\'s own story','about.html')
    contact = f'''<a class="big-link" href="{TIKTOK}" target="_blank" rel="noopener">@plushplanet_zm</a>
<ul class="contact-list"><li><span>TikTok</span><span>Message us there</span></li><li><span>WhatsApp</span><span>To be added</span></li><li><span>Email</span><span>To be added</span></li><li><span>Location</span><span>Lusaka</span></li></ul>'''
    subpage('contact.html','Contact','Contact Plush Planet.','Contact','The quickest way to reach us is TikTok.',contact,'Placeholder page: contact details to be added','contact.html')
    cart = '<div class="empty"><h2>Your cart is empty.</h2><p>Cart and checkout are coming soon. For now, message us on TikTok to order.</p><a class="btn" href="shop.html">Browse the shop <i style="font-style:normal">&rarr;</i></a></div>'
    subpage('cart.html','Cart','Your Plush Planet cart.','Cart','',cart,None,'cart.html')

home(); pages()
print("built")
