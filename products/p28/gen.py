"""Generates index.html for p28 (Trail Nature Journal & Birding Life List). Run: python3 gen.py
Base CSS is taken from p21 (same kit blocks), plus the p28 extras below."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
T = "Trail Nature Journal"
base = "".join(re.findall(r"<style>.*?</style>", open(os.path.join(here, "..", "p21", "index.html")).read(), re.S))

CSS = """<style>
.cover.photo .cphoto{background-position:center 40%}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10pt 14pt}
.two>div{background:#fff;border:1pt solid #CFC7B6;border-radius:8pt;padding:10pt 12pt}
.two h3{margin:0 0 4pt;font-size:13pt}
.two p,.two ul{margin:0;font-size:10.2pt;line-height:1.48}
.two ul{padding-left:14pt}
.tag{display:inline-block;font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--clay);margin-bottom:4pt}
.fn{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:9pt 12pt 10pt;height:4.42in;display:flex;flex-direction:column}
.fn+.fn{margin-top:12pt}
.fn .top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.4pt solid var(--forest);padding-bottom:4pt}
.fn .top h3{margin:0;font-size:13pt}
.fn .top span{font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--sage)}
.fn .body{flex:1;display:grid;grid-template-columns:1fr 2.1in;gap:0 14pt;min-height:0}
.fn .fl{height:22pt}
.fn .wl{height:21pt}
.fn .body>div:first-child{display:flex;flex-direction:column;min-height:0}
.fn .nl{flex:1 1 0;min-height:0;margin-top:6pt;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 20pt,#CFC7B6 20pt,#CFC7B6 20.8pt)}
html.bw .fn .nl{background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 20pt,#999 20pt,#999 20.8pt)}
.fn .ol{font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest);margin:7pt 0 0}
.fn .opts{font-size:8.5pt;margin-top:4pt;gap:3pt 9pt}
.fn .sk{display:flex;flex-direction:column;gap:8pt;padding-top:8pt}
.fn .sk div{flex:1;border:1.1pt dashed #B9B1A0;border-radius:6pt;position:relative}
.fn .sk div span{position:absolute;left:7pt;top:6pt;font:700 6.6pt/1.3 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:#A39C8D}
.ll{display:grid;grid-template-columns:1fr 1fr;gap:0 20pt}
.lr{display:grid;grid-template-columns:20pt 1fr 0.62in 0.95in;gap:0 6pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:25.4pt;padding-bottom:3pt;font-size:9pt}
.lr .n{font:600 10.5pt/1 var(--serif);color:var(--clay)}
.lr.h{border-bottom:1.5pt solid var(--forest);height:auto;padding-bottom:5pt;font:700 7pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.lr i{display:block;border-left:0.6pt dashed #DCD5C7;height:14pt}
.sr{display:grid;grid-template-columns:1.9fr 0.8in 1.3fr;gap:0 10pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:24pt;padding-bottom:3pt;font-size:9pt}
.sr.h{border-bottom:1.5pt solid var(--forest);height:auto;padding-bottom:5pt;font:700 7.2pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.mt{display:grid;grid-template-columns:0.55in repeat(5,0.6in) 1fr;gap:0 8pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:40pt;padding-bottom:4pt;font-size:9pt}
.mt.h{border-bottom:1.5pt solid var(--forest);height:auto;padding-bottom:5pt;font:700 7pt/1.2 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--forest)}
.mt b{font:600 11pt/1 var(--serif);color:var(--clay)}
.mt i{display:block;height:24pt;border-left:0.6pt dashed #DCD5C7}
.fs{display:grid;grid-template-columns:1.5fr 1.7fr 0.9in 1.2fr;gap:0 10pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:44pt;padding-bottom:4pt;font-size:9pt}
.fs.h{border-bottom:1.5pt solid var(--forest);height:auto;padding-bottom:5pt;font:700 7.2pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.look{background:var(--soft);border-radius:8pt;padding:11pt 14pt;margin-bottom:6pt}
.look h3{margin:0 0 4pt;font-size:12.5pt}
.look ul{margin:0;padding-left:14pt;font-size:10pt;line-height:1.48;columns:2;column-gap:22pt}
.look li{break-inside:avoid;margin-bottom:3pt}
.sz{display:grid;grid-template-columns:repeat(4,1fr);gap:8pt;margin:6pt 0 4pt}
.sz>div{background:#fff;border:1pt solid #CFC7B6;border-radius:7pt;padding:8pt 10pt}
.sz b{display:block;font:600 12pt/1.1 var(--serif);color:var(--forest)}
.sz span{font-size:9pt;color:#5F5F5A}
.sk60{display:grid;grid-template-columns:1fr 2.1in;gap:14pt;align-items:stretch}
.sk60 .bx{border:1.1pt dashed #B9B1A0;border-radius:6pt;background:#fff;position:relative;min-height:1.6in}
.sk60 .bx span{position:absolute;left:7pt;top:6pt;font:700 6.6pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:#A39C8D}
.gl{display:grid;grid-template-columns:repeat(4,1fr);gap:8pt}
.gl>div{background:var(--soft);border-radius:8pt;padding:9pt 10pt;height:0.8in;font:700 7pt/1.25 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.firsts>div{display:grid;grid-template-columns:14pt 1fr 1.3in;gap:8pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;padding:8pt 0 4pt;font-size:10pt}
.firsts i{width:11pt;height:11pt;border:1.3pt solid var(--forest);border-radius:2pt;background:#fff;align-self:center}
.firsts span.d{font:600 7pt/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--sage);text-align:right}
.ruleset>div{display:grid;grid-template-columns:24pt 1fr;gap:8pt;padding:8pt 0;border-bottom:0.6pt solid var(--line)}
.ruleset .n{font:600 16pt/1 var(--serif);color:var(--clay)}
.ruleset h3{margin:0 0 3pt;font-size:12.5pt}
.ruleset p{margin:0;font-size:10pt;line-height:1.45}
html.bw .two>div,html.bw .fn,html.bw .sz>div,html.bw .sk60 .bx{background:#fff}
html.bw .look,html.bw .gl>div{background:#fff;border:0.8pt solid #999}
</style>"""

pages = []
def page(body, n, cls="fill"):
    folio = f'<div class="folio"><span>{T}</span><span>{n}</span></div>' if n else ""
    pages.append(f'<section class="page {cls}">{body}{folio}</section>')
def head(kicker, title, right):
    return f'<div class="ph"><div><div class="kicker" style="margin-bottom:5pt">{kicker}</div><h2>{title}</h2></div><div class="r">{right}</div></div>'

# 1 cover
pages.append('''<section class="page cover photo fill"><div class="cphoto"></div><div class="cshade"></div><div class="brand" style="position:relative">HikeSupply Co.</div>
<div class="art bwart"><svg width="460" height="300" viewBox="0 0 460 300" fill="none" stroke="#2C3B2E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M0 250 L110 140 L170 190 L260 90 L360 200 L410 160 L460 210"/>
<path d="M60 250 v-60 M60 205 l-22 22 M60 205 l22 22 M60 190 l-16 16 M60 190 l16 16 M60 176 l-10 10 M60 176 l10 10"/>
<path d="M300 120 q18 -14 36 -2 q12 -10 26 -2 M335 118 l4 6"/>
<path d="M150 290 q40 -30 80 0 M190 290 v-26 M180 270 q10 -14 20 0"/>
<path d="M330 286 l8 -14 l8 14 M352 278 l8 -14 l8 14"/></svg></div>
<div style="position:relative"><h1>Trail Nature Journal &amp; Birding Life List</h1><p class="sub" style="max-width:6.2in">Field notes for hikers who want to notice more: a life list for your first 100 birds, pages for 16 birds, 8 wildflowers and plants, 4 trees and 4 animal tracks, four season pages, a monthly tally and your favourite spots.</p>
<div class="meta" style="margin-top:22pt"><span>32 printable pages</span><span>Inches and cm</span><span>US and Canada</span></div></div></section>''')

# 2 how to use
page('''<div class="kicker">Start here</div><h2>How to use this journal</h2>
<p class="lead">You do not need to be an expert. This journal helps you slow down on the trail, notice one thing well, and keep a record of what you found through the seasons.</p>
<div class="steps2">
<div><div class="n">1</div><div><h3>Read the short guide</h3><p>Pages 3 to 5: set a few nature goals, learn what to look at in a bird, plant, tree or track, and how to watch wildlife without disturbing it.</p></div></div>
<div><div class="n">2</div><div><h3>One entry per sighting</h3><p>Use one field note box per bird, plant, tree or track. On a busy day, pick the one you saw best and fill that in fully.</p></div></div>
<div><div class="n">3</div><div><h3>Sketch, then name it</h3><p>Write what you see first and guess the name later. A rough sketch and a few notes are enough to check the ID at home.</p></div></div>
<div><div class="n">4</div><div><h3>Keep the lists going</h3><p>Add every new bird to the life list (pages 6 and 7), firsts of the year to the season pages and your counts to the monthly tally.</p></div></div></div>
<div class="box" style="margin-top:14pt"><h3 style="margin-top:0">Print tips</h3><p style="margin:0">Print on US Letter or A4 at 100% (or "fit to page"). The printer-friendly file uses much less ink. Print the field note pages as often as you like for your own use. Card stock and a small binder or clipboard work well on the trail; a pencil writes in cold and damp weather when pens do not.</p></div>
<div class="warn"><b>Leave it as you found it.</b> This journal is for looking, sketching and writing. Take notes and photos, not flowers, feathers, nests or rocks. Page 5 explains why.</div>
<div class="lab" style="margin-top:8pt">This journal belongs to</div><div class="wl"></div>
<div class="lab">Started on</div><div class="wl"></div>''', 2)

# 3 goals
page(f'''{head("Goals", "My 2027 nature goals", "Notice more<br>this year")}
<p class="lead">Small, clear goals keep you looking. Pick a few that make you want to get outside.</p>
<div class="lab">Numbers I want to reach</div>
<div class="gl"><div>New birds</div><div>Wildflowers and plants</div><div>Trees I can name</div><div>Animal tracks</div></div>
<div class="lab" style="margin-top:14pt">Firsts to try</div>
<div class="firsts">
<div><i></i><span>A sunrise hike (start in the dark, back with daylight to spare)</span><span class="d">Date</span></div>
<div><i></i><span>Learn 10 bird songs by ear</span><span class="d">Date</span></div>
<div><i></i><span>Hear an owl calling</span><span class="d">Date</span></div>
<div><i></i><span>Join a guided bird walk or a bird count</span><span class="d">Date</span></div>
<div><i></i><span>Find and sketch tracks in snow or mud</span><span class="d">Date</span></div>
<div><i></i><span>Photograph 10 wildflowers without picking one</span><span class="d">Date</span></div>
<div><i></i><span>Name 5 trees by their bark alone</span><span class="d">Date</span></div>
<div><i></i><span>Visit a new park or nature reserve</span><span class="d">Date</span></div>
<div><i></i><span>Take a friend or child on a "notice more" walk</span><span class="d">Date</span></div></div>
<div class="lab" style="margin-top:14pt">Places I want to explore</div><div class="notes"></div>''', 3)

# 4 how to observe
page(f'''{head("Skills", "How to observe", "Look first,<br>name it later")}
<p class="lead">Most wrong IDs come from naming too fast. Watch for a while and note these six things before you look anything up.</p>
<div class="sz"><div><b>Size</b><span>Compare with a bird or object you know</span></div><div><b>Shape</b><span>Bill, tail, legs, overall outline</span></div><div><b>Colour</b><span>Where each colour sits, not just which</span></div><div><b>Behaviour</b><span>Hops, walks, climbs, hovers, flicks</span></div></div>
<div class="sz" style="margin-top:0"><div><b>Habitat</b><span>Forest, meadow, water, shrubs, rock</span></div><div><b>Sound</b><span>Song, call, drumming, rustle</span></div><div><b>Time</b><span>Hour, season, weather</span></div><div><b>Where</b><span>Place and rough elevation</span></div></div>
<div class="two" style="margin-top:6pt">
<div><span class="tag">Birds</span><h3>Use three sizes you know</h3><p>A house sparrow is about 6 in (16 cm), an American robin about 10 in (25 cm) and an American crow about 17 in (45 cm). "Between robin and crow" is a very useful note. Look for wing bars, eye rings and the shape of the bill.</p></div>
<div><span class="tag">Plants</span><h3>Count and look closely</h3><p>Count the petals, note the flower colour and look at the leaves: their shape, whether the edge is smooth or toothed, and whether they grow opposite each other or alternate up the stem. Leaves of three: let it be (poison ivy).</p></div>
<div><span class="tag">Trees</span><h3>Bark, leaves and cones</h3><p>Note the bark (smooth, furrowed, peeling, plates), the leaves or needles and any cones, nuts or fruit. With conifers, check whether needles grow in bundles (pines) or one by one (spruce, fir and others).</p></div>
<div><span class="tag">Tracks</span><h3>Measure before you guess</h3><p>Measure length and width and count the toes. Dog family tracks usually show claws; cat tracks usually do not. Deer leave two pointed halves. Note the pattern too: how far apart and how the prints are grouped.</p></div></div>
<h3>Sketch in 60 seconds</h3>
<div class="sk60"><ol class="steps" style="margin:0"><li>Draw two ovals: a small one for the head, a bigger one for the body.</li><li>Add the bill, tail and legs as simple lines.</li><li>Draw arrows to the markings and write the colours in words.</li><li>Add size, time and what it was doing. Done: the sketch is a note, not art.</li></ol><div class="bx"><span>Practice sketch</span></div></div>''', 4)

# 5 respect wildlife
page(f'''{head("Trail ethics", "Respect wildlife and plants", "If it reacts to you,<br>you are too close")}
<p class="lead">Good observers are invisible. If an animal stops feeding, stares at you, moves away or calls in alarm, step back.</p>
<div class="ruleset">
<div><div class="n">1</div><div><h3>Keep your distance</h3><p>Use binoculars or a zoom lens instead of walking closer. Many national parks ask you to stay at least 25 yards (23 m) from most wildlife and 100 yards (91 m) from bears and wolves. Rules differ by park: check the park's own page.</p></div></div>
<div><div class="n">2</div><div><h3>Never feed wildlife</h3><p>Human food makes animals sick and teaches them to approach people, which often ends badly for the animal. Pack out every crumb and peel.</p></div></div>
<div><div class="n">3</div><div><h3>Leave nests and young alone</h3><p>Watch nests from far away and only briefly. A young bird on the ground is usually being cared for by its parents nearby. Nests, eggs and feathers of most wild birds are protected by law in the US and Canada: sketch them, do not collect them.</p></div></div>
<div><div class="n">4</div><div><h3>Go easy on bird song playback</h3><p>Playing recordings to call birds in stresses them. Use it rarely or not at all, never near nests or for rare birds, and never where a park does not allow it.</p></div></div>
<div><div class="n">5</div><div><h3>Do not pick or dig plants</h3><p>In US national parks and in Canada's national parks it is not allowed to pick flowers or take plants, rocks, antlers or other natural objects. Other parks and reserves have their own rules. Photograph and sketch instead.</p></div></div>
<div><div class="n">6</div><div><h3>Stay on the trail</h3><p>Stepping off the path to get closer tramples plants and nests. On muddy trails, walk through the middle instead of widening the path.</p></div></div>
<div><div class="n">7</div><div><h3>Never eat what you find</h3><p>Do not eat wild plants, berries or mushrooms based on a book, an app or this journal. Many look-alikes are poisonous.</p></div></div></div>
<p class="small" style="margin-top:8pt">Follow park rules. Check the National Park Service (nps.gov), Parks Canada (parks.canada.ca), your state or provincial parks and Leave No Trace (lnt.org).</p>
<div class="lab" style="margin-top:6pt">Park rules to remember where I hike</div><div class="notes"></div>''', 5)

# 6-7 life list
for k in range(2):
    start = 1 + 50 * k
    def col(a):
        rows = '<div class="lr h"><span>#</span><span>Species</span><span>Date</span><span>Place</span></div>'
        rows += "".join(f'<div class="lr"><span class="n">{i}</span><span></span><span></span><span></span></div>' for i in range(a, a + 25))
        return f"<div>{rows}</div>"
    page(f'''{head("Birding life list", "My first 100 birds" if k == 0 else "Life list, continued", f"Birds {start} to {start+49}")}
<div class="ll">{col(start)}{col(start+25)}</div>''', 6 + k)

# field note boxes
def fn(kind, n, left, right):
    return f'''<div class="fn"><div class="top"><h3>{kind} {n}</h3><span>Date ______________&nbsp;&nbsp; Time ________</span></div>
<div class="body"><div>{left}<div class="ol">More notes</div><div class="nl"></div></div><div class="sk">{right}</div></div></div>'''

BIRD = '''<div class="fl">Place</div><div class="fl">Weather</div>
<div class="ol">Size</div><div class="opts"><span>Sparrow</span><span>Robin</span><span>Crow</span><span>Bigger</span></div>
<div class="ol">Seen in</div><div class="opts"><span>Forest</span><span>Meadow</span><span>Water</span><span>Shrubs</span><span>Overhead</span></div>
<div class="fl">Colours and markings</div><div class="wl"></div>
<div class="fl">Call or song</div><div class="fl">What it was doing</div>
<div class="f2"><div class="fl">My ID</div><div class="fl">Checked with</div></div>'''
PLANT = '''<div class="fl">Place</div>
<div class="ol">Type</div><div class="opts"><span>Wildflower</span><span>Shrub</span><span>Fern</span><span>Grass</span><span>Other</span></div>
<div class="ol">Leaves</div><div class="opts"><span>Smooth edge</span><span>Toothed</span><span>Lobed</span><span>Compound</span><span>Needle-like</span></div>
<div class="ol">Leaves grow</div><div class="opts"><span>Opposite</span><span>Alternate</span><span>In a ring</span><span>From the base</span></div>
<div class="f2"><div class="fl">Flower colour</div><div class="fl">Petals</div>
<div class="fl">Height <span class="u"><b></b>in / <b></b>cm</span></div><div class="fl">Habitat</div></div>
<div class="fl">Smell, texture, insects on it</div>
<div class="f2"><div class="fl">My ID</div><div class="fl">Checked with</div></div>'''
TREE = '''<div class="fl">Place</div><div class="f2"><div class="fl">Height guess <span class="u"><b></b>ft / m</span></div><div class="fl">Trunk width</div></div>
<div class="ol">Bark</div><div class="opts"><span>Smooth</span><span>Furrowed</span><span>Peeling</span><span>Plates</span><span>Papery</span></div>
<div class="ol">Leaves</div><div class="opts"><span>Broad leaves</span><span>Needles in bundles</span><span>Single needles</span><span>Scales</span></div>
<div class="f2"><div class="fl">Leaf length <span class="u"><b></b>in / cm</span></div><div class="fl">Colour now</div></div>
<div class="fl">Cones, nuts, fruit or buds</div><div class="fl">Animals or birds using it</div>
<div class="f2"><div class="fl">My ID</div><div class="fl">Checked with</div></div>'''
TRACK = '''<div class="fl">Place</div>
<div class="ol">Surface</div><div class="opts"><span>Snow</span><span>Mud</span><span>Sand</span><span>Dust</span></div>
<div class="f2"><div class="fl">Length <span class="u"><b></b>in / cm</span></div><div class="fl">Width <span class="u"><b></b>in / cm</span></div></div>
<div class="f2"><div class="fl">Stride <span class="u"><b></b>in / cm</span></div><div class="fl">Toes</div></div>
<div class="ol">Claws</div><div class="opts"><span>Showing</span><span>Not showing</span><span>Hooves</span></div>
<div class="ol">Other signs</div><div class="opts"><span>Scat</span><span>Chewed</span><span>Feathers</span><span>Path</span><span>Den</span></div>
<div class="fl">What made it (my guess)</div><div class="fl">Checked with</div>'''

for p in range(8):
    a, b = 2 * p + 1, 2 * p + 2
    page(f'''{head("Bird field notes", "Birds I saw", f"Birds {a} and {b}")}{fn("Bird", a, BIRD, '<div><span>Sketch: bill, tail,<br>markings</span></div>')}{fn("Bird", b, BIRD, '<div><span>Sketch: bill, tail,<br>markings</span></div>')}''', 8 + p)
for p in range(4):
    a, b = 2 * p + 1, 2 * p + 2
    page(f'''{head("Wildflower and plant notes", "Plants I found", f"Plants {a} and {b}")}{fn("Plant", a, PLANT, '<div><span>Sketch: flower</span></div><div><span>Sketch: leaf</span></div>')}{fn("Plant", b, PLANT, '<div><span>Sketch: flower</span></div><div><span>Sketch: leaf</span></div>')}''', 16 + p)
for p in range(2):
    a, b = 2 * p + 1, 2 * p + 2
    page(f'''{head("Tree notes", "Trees I met", f"Trees {a} and {b}")}{fn("Tree", a, TREE, '<div><span>Bark rubbing<br>paper on bark, rub<br>with a crayon side</span></div><div><span>Leaf or needle</span></div>')}{fn("Tree", b, TREE, '<div><span>Bark rubbing<br>paper on bark, rub<br>with a crayon side</span></div><div><span>Leaf or needle</span></div>')}''', 20 + p)
for p in range(2):
    a, b = 2 * p + 1, 2 * p + 2
    page(f'''{head("Tracks and signs", "Who passed here?", f"Tracks {a} and {b}")}{fn("Track", a, TRACK, '<div><span>Sketch one print<br>and the pattern</span></div>')}{fn("Track", b, TRACK, '<div><span>Sketch one print<br>and the pattern</span></div>')}''', 22 + p)

# 24-27 seasons
SEAS = [
 ("Winter", "Bare trees, clear tracks", [
  "Fresh snow shows tracks best, often the morning after a snowfall",
  "Birds gather where food is: berry bushes, conifers and feeders",
  "Bare branches make birds and old nests easier to see (leave nests alone)",
  "Learn trees by bark, buds and twigs",
  "Some owls call and start nesting in late winter",
  "Bird counts run from mid-December to early January"]),
 ("Spring", "Songs at dawn, early flowers", [
  "Migrating birds return; in much of the US and Canada the peak is April and May",
  "Birds sing most in the first hours after sunrise",
  "Early wildflowers bloom on the forest floor before the trees leaf out",
  "Soft mud holds clear tracks",
  "Muddy trails: walk through the middle, not around",
  "Nesting season starts: give nests extra space"]),
 ("Summer", "Peak flowers, young animals", [
  "Wildflowers peak; higher up in the mountains they bloom later in the summer",
  "Young birds leave the nest; parents are usually close by, so leave them",
  "Butterflies, bees and dragonflies are easiest to watch on warm days",
  "Go early: animals are more active in the cool morning",
  "Heat and ticks: carry water and do a tick check after the hike",
  "Long days: plan a sunrise or evening walk, back before dark"]),
 ("Fall", "Migration, colour, seeds", [
  "Birds migrate south; hawks often follow ridges on clear fall days",
  "Leaves change colour: note the date for each tree you know",
  "Look for seeds, nuts, cones and berries, and who eats them",
  "Mushrooms appear after rain: photograph them, never eat them",
  "Hunting seasons open: wear blaze orange where hunting is allowed",
  "Days get short: check the sunset time before you start"]),
]
for i, (s, r, tips) in enumerate(SEAS):
    lis = "".join(f"<li>{t}</li>" for t in tips)
    rows = '<div class="sr h"><span>First of the year: what I saw</span><span>Date</span><span>Where</span></div>' + '<div class="sr"><span></span><span></span><span></span></div>' * 13
    page(f'''{head("Seasons", f"{s} firsts", r)}
<div class="look"><h3>What to look for in {s.lower()}</h3><ul>{lis}</ul></div>
{rows}<div class="lab" style="margin-top:10pt">Best moment of the {s.lower()}</div><div class="notes"></div>''', 24 + i)

# 28 monthly tally
MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
rows = '<div class="mt h"><span>Month</span><span>Hikes</span><span>Birds</span><span>Plants</span><span>Trees</span><span>Tracks</span><span>Best sighting</span></div>'
rows += "".join(f'<div class="mt"><b>{m}</b><i></i><i></i><i></i><i></i><i></i><span></span></div>' for m in MON)
page(f'''{head("Tally", "Monthly sightings", "One year<br>at a glance")}
<p style="font-size:10pt;margin:0 0 4pt">Count new entries each month (not repeats). Add the totals at the end of the year.</p>
{rows}<div class="tot" style="margin-top:12pt"><div>Total hikes</div><div>Total birds</div><div>Plants and trees</div><div>Tracks</div></div>''', 28)

# 29 favourite spots
rows = '<div class="fs h"><span>Place</span><span>What I saw</span><span>Best season</span><span>Notes (parking, best time)</span></div>' + '<div class="fs"><span></span><span></span><span></span><span></span></div>' * 13
page(f'''{head("Places", "My favourite spots", "Where to go<br>back to")}
<p style="font-size:10pt;margin:0 0 4pt">Keep the places that gave you the best sightings. Write the trail or area, not exact nest or den sites.</p>{rows}''', 29)

# 30 sketch page
page(f'''{head("Sketches", "Sketch page", "Anything worth<br>remembering")}
<div class="free" style="height:8.62in"><span>Sketch, date and place</span></div>''', 30)

# 31 where to check IDs
page(f'''{head("Identification", "Where to check your IDs", "Your notes plus<br>a second source")}
<p class="lead">An ID from a single photo or a single app can be wrong. Check two sources, and when in doubt write "maybe" next to the name.</p>
<div class="res">
<div><h3>Bird ID apps</h3><p>Free apps from bird research groups suggest birds from a photo, a description or a recording of the song. Treat the answer as a suggestion and compare it with your notes.</p></div>
<div><h3>Plant ID apps</h3><p>Photo apps are a good start for wildflowers and trees. Photograph the flower, the leaves and the whole plant. Never use an app to decide if something is safe to eat.</p></div>
<div><h3>Regional field guides</h3><p>A printed guide for your region (eastern or western North America, or your state or province) works without signal and shows look-alikes side by side.</p></div>
<div><h3>Community science sites</h3><p>Some free sites let you share sightings with photos so other naturalists can help with the ID, and your records help researchers.</p></div>
<div><h3>Park rangers and visitor centers</h3><p>Rangers know what lives in their park and often post recent sightings. Many parks run free guided walks.</p></div>
<div><h3>Nature centers and bird clubs</h3><p>Local nature centers, Audubon chapters (US) and naturalist clubs run beginner walks where you can learn songs and tracks in person.</p></div>
<div><h3>Bird counts</h3><p>The Christmas Bird Count runs from mid-December to early January (Audubon in the US, Birds Canada in Canada). Beginners are welcome on many count teams.</p></div>
<div><h3>Official sources</h3><p>Park rules and wildlife safety: nps.gov, parks.canada.ca, your state or provincial wildlife agency, and lnt.org.</p></div></div>
<div class="lab" style="margin-top:10pt">My apps, guides and local groups</div><div class="notes"></div>''', 31)

# 32 back page
pages.append('''<section class="page back fill"><div class="brand">HikeSupply Co.</div>
<div><h2>Keep noticing</h2>
<div class="bk" style="margin-top:14pt">
<div><h3>Hiking Journal &amp; Trail Log</h3><p>Log every hike: route, distance, weather, how it felt and what you want to remember.</p><div class="u">hikesupplyco.com</div></div>
<div><h3>Pocket Trail Log</h3><p>A print-and-fold mini journal that fits in a pocket for quick notes on the trail.</p><div class="u">hikesupplyco.com</div></div></div>
<p style="margin-top:22pt;font-size:11pt;max-width:6.4in">Thank you for buying from a small hiking shop. We hope this journal helps you see a little more on every hike.</p></div>
<div><p style="font-size:8.6pt;max-width:6.6in">This journal gives general nature-watching information. Follow the rules of each park, keep a safe distance from wildlife, and never eat wild plants, berries or mushrooms. Distances and sizes are approximate. For personal use: print as many copies as you like for yourself and your own household. Cover photo: - landsmann - / Pexels.</p>
<p style="font-size:10pt;margin:0;font-weight:600;color:#F5F1EA">hikesupplyco.com</p></div></section>''')

html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../_kit/brand.css">{base}{CSS}</head><body>{"".join(pages)}</body></html>'
open(os.path.join(here, "index.html"), "w").write(html)
print("ok", len(pages))
