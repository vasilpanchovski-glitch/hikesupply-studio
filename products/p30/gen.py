"""Generates index.html for p30 (Waterfall Chaser's Logbook & Bucket List). Run: python3 gen.py
Base CSS is taken from p29 (p28 base + p29 extras), plus the p30 extras below."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
T = "Waterfall Chaser&rsquo;s Logbook"
base = "".join(re.findall(r"<style>.*?</style>", open(os.path.join(here, "..", "p29", "index.html")).read(), re.S))

CSS = """<style>
.cover.photo .cphoto{background-position:center 8%}
.cover.photo .cshade{background:linear-gradient(180deg,rgba(20,38,30,.55) 0%,rgba(20,38,30,0) 16%,rgba(20,38,30,0) 46%,rgba(20,38,30,.84) 72%,rgba(20,38,30,.97) 100%)}
.wf{width:100%;border-collapse:collapse;font-size:8.9pt;margin:0}
.wf td{padding:3.3pt 5pt;border-bottom:0.6pt solid var(--line);vertical-align:middle;line-height:1.22}
.wf th{padding:4pt 5pt;font-size:6.9pt}
.wf tr.rg td{border-bottom:1.3pt solid var(--forest);padding:8pt 5pt 3pt;font:700 7.4pt/1 var(--sans);letter-spacing:.13em;text-transform:uppercase;color:var(--clay)}
.wf td.n{font:600 10.5pt/1 var(--serif);color:var(--clay);width:20pt}
.wf td.k{width:14pt}.wf td.k i{display:block;width:10pt;height:10pt;border:1.2pt solid var(--forest);border-radius:2pt;background:#fff}
.wf td.nm b{display:block;font-weight:600;color:var(--forest);font-size:9.4pt}
.wf td.nm span{color:#6B6B66;font-size:8pt}
.wf td.st{width:30pt;font:700 7.6pt/1 var(--sans);letter-spacing:.06em;color:var(--sage)}
.wf td.ht{width:86pt;white-space:nowrap;font-size:8.6pt}
.wf td.dt{width:70pt}.wf td.dt s{display:block;border-bottom:0.8pt solid #BDB5A4;height:11pt;text-decoration:none}
.badges{display:grid;grid-template-columns:repeat(4,1fr);gap:16pt 14pt;margin-top:10pt}
.badges>div{text-align:center}
.badges svg{width:1.45in;height:1.45in;display:block;margin:0 auto 5pt}
.badges h3{margin:0;font-size:11.5pt}
.badges p{margin:2pt 0 0;font:700 6.8pt/1.3 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--sage)}
.flow{display:flex;gap:0;margin-top:4pt;border:1pt solid #CFC7B6;border-radius:6pt;overflow:hidden;background:#fff}
.flow span{flex:1;text-align:center;padding:6pt 0;font:700 7pt/1 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--forest);border-left:0.6pt solid #CFC7B6}
.flow span:first-child{border-left:0}
.flow span::before{content:"";display:block;width:9pt;height:9pt;border:1.1pt solid var(--forest);border-radius:50%;margin:0 auto 4pt;background:#fff}
.stars{display:flex;gap:5pt;align-items:center}
.stars svg{width:15pt;height:15pt}
.pbox{border:1.1pt dashed #B9B1A0;border-radius:8pt;background:#fff;position:relative}
.pbox span{position:absolute;left:10pt;top:8pt;font:700 7pt/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:#A39C8D}
.lgtop{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2pt solid var(--forest);padding-bottom:6pt;margin-bottom:4pt}
.lgtop .nm{flex:1;font:700 7.5pt/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--forest);height:40pt;display:flex;align-items:flex-start}
.lgtop .no{font:700 7.5pt/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--sage);text-align:right}
.lgtop .no b{display:block;font:600 26pt/1 var(--serif);color:var(--clay);letter-spacing:0;margin-top:4pt}
.own{display:grid;grid-template-columns:20pt 2.1in 1.3in 0.75in 1fr;gap:0 9pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:44pt;padding-bottom:4pt;font-size:9pt}
.own.h{border-bottom:1.5pt solid var(--forest);height:auto;padding-bottom:5pt;font:700 7pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.own .n{font:600 12pt/1 var(--serif);color:var(--clay)}
.c50{display:grid;grid-template-columns:repeat(10,1fr);gap:6pt;margin-top:6pt}
.c50 div{height:0.46in;width:0.46in;justify-self:center;border:1pt solid #CFC7B6;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font:600 9pt/1 var(--serif);color:#A39C8D}
.c50 div.ms{border:1.6pt solid var(--clay);color:var(--clay)}
.rg8{display:grid;grid-template-columns:repeat(4,1fr);gap:8pt;margin-top:6pt}
.rg8 div{border:1pt solid #CFC7B6;border-radius:6pt;background:#fff;padding:7pt 8pt;font:700 7pt/1.25 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--forest);display:flex;gap:6pt;align-items:center}
.rg8 div i{flex:none;width:10pt;height:10pt;border:1.2pt solid var(--forest);border-radius:2pt}
.src{display:grid;grid-template-columns:1fr 1fr;gap:4pt 18pt;margin-top:8pt}
.src>div{border-bottom:1pt solid #4A5C4C;padding:5pt 0 6pt}
.src h3{color:var(--stone);margin:0 0 2pt;font-size:11.5pt}
.src p{margin:0;font-size:8.8pt;line-height:1.36}
.src .u{font:600 8.2pt/1.3 var(--sans);color:#E9C9B6;margin-top:2pt}
html.bw .src>div{border-color:#999}html.bw .src h3{color:#222}html.bw .src .u{color:#222}
html.bw .pbox,html.bw .flow,html.bw .rg8 div,html.bw .c50 div{background:#fff}
</style>"""

pages = []
def page(body, n, cls="fill"):
    folio = f'<div class="folio"><span>{T}</span><span>{n}</span></div>' if n else ""
    pages.append(f'<section class="page {cls}">{body}{folio}</section>')
def head(kicker, title, right):
    return f'<div class="ph"><div><div class="kicker" style="margin-bottom:5pt">{kicker}</div><h2>{title}</h2></div><div class="r">{right}</div></div>'
def fx(label, unit=""):
    return f'<div class="fx">{label}{f"<span class=u>{unit}</span>" if unit else ""}</div>'

# ---- the list: (name, place, state/province, height in ft or ("m", metres) or None)
R = [
("Pacific Northwest", [
 ("Multnomah Falls", "Columbia River Gorge National Scenic Area", "OR", 620),
 ("South Falls", "Silver Falls State Park", "OR", 177),
 ("Snoqualmie Falls", "Snoqualmie Falls Park", "WA", 268),
 ("Palouse Falls", "Palouse Falls State Park", "WA", 198),
 ("Marymere Falls", "Olympic National Park", "WA", 90),
 ("Comet Falls", "Mount Rainier National Park", "WA", 320),
 ("Shoshone Falls", "Shoshone Falls Park, Twin Falls", "ID", 212)]),
("California", [
 ("Yosemite Falls", "Yosemite National Park", "CA", 2425),
 ("Vernal Fall", "Yosemite National Park", "CA", 317),
 ("Nevada Fall", "Yosemite National Park", "CA", 594),
 ("Bridalveil Fall", "Yosemite National Park", "CA", 620),
 ("Burney Falls", "McArthur-Burney Falls Memorial State Park", "CA", 129),
 ("McWay Falls", "Julia Pfeiffer Burns State Park", "CA", 80),
 ("Rainbow Falls", "Devils Postpile National Monument", "CA", 101)]),
("Rockies", [
 ("Lower Falls of the Yellowstone", "Yellowstone National Park", "WY", 308),
 ("Upper Falls of the Yellowstone", "Yellowstone National Park", "WY", 109),
 ("Hidden Falls", "Grand Teton National Park", "WY", 100),
 ("Alberta Falls", "Rocky Mountain National Park", "CO", 30),
 ("Bridal Veil Falls", "Telluride, Uncompahgre National Forest", "CO", 365),
 ("St. Mary Falls", "Glacier National Park", "MT", None),
 ("Running Eagle Falls", "Glacier National Park", "MT", None)]),
("Southwest", [
 ("Lower Calf Creek Falls", "Grand Staircase-Escalante National Monument", "UT", 126),
 ("Emerald Pools", "Zion National Park", "UT", None),
 ("Havasu Falls", "Havasupai Reservation (tribal permit)", "AZ", None),
 ("Fossil Creek Waterfall", "Coconino National Forest (permit in season)", "AZ", None)]),
("Midwest and Great Lakes", [
 ("Upper Tahquamenon Falls", "Tahquamenon Falls State Park", "MI", 50),
 ("Munising Falls", "Pictured Rocks National Lakeshore", "MI", 50),
 ("Minnehaha Falls", "Minnehaha Regional Park, Minneapolis", "MN", 53),
 ("High Falls of the Pigeon River", "Grand Portage State Park", "MN", 120),
 ("Brandywine Falls", "Cuyahoga Valley National Park", "OH", 60),
 ("Cedar Falls", "Hocking Hills State Park", "OH", None)]),
("Southeast and Appalachia", [
 ("Laurel Falls", "Great Smoky Mountains National Park", "TN", 80),
 ("Grotto Falls", "Great Smoky Mountains National Park", "TN", 25),
 ("Rainbow Falls", "Great Smoky Mountains National Park", "TN", 80),
 ("Ramsey Cascades", "Great Smoky Mountains National Park", "TN", 100),
 ("Fall Creek Falls", "Fall Creek Falls State Park", "TN", 256),
 ("Amicalola Falls", "Amicalola Falls State Park", "GA", 729),
 ("Looking Glass Falls", "Pisgah National Forest", "NC", 60),
 ("Cumberland Falls", "Cumberland Falls State Resort Park", "KY", 68)]),
("Northeast", [
 ("American Falls (Niagara)", "Niagara Falls State Park", "NY", None),
 ("Taughannock Falls", "Taughannock Falls State Park", "NY", 215),
 ("Kaaterskill Falls", "Catskill Park (both tiers)", "NY", 260),
 ("Ganoga Falls", "Ricketts Glen State Park", "PA", 94),
 ("Arethusa Falls", "White Mountain National Forest", "NH", None)]),
("Canada", [
 ("Takakkaw Falls", "Yoho National Park", "BC", ("m", 373)),
 ("Helmcken Falls", "Wells Gray Provincial Park", "BC", ("m", 141)),
 ("Athabasca Falls", "Jasper National Park", "AB", ("m", 23)),
 ("Johnston Canyon Upper Falls", "Banff National Park", "AB", ("m", 30)),
 ("Horseshoe Falls (Niagara)", "Niagara Parks", "ON", None),
 ("Montmorency Falls", "Parc de la Chute-Montmorency", "QC", ("m", 83))]),
]
assert sum(len(x[1]) for x in R) == 50, sum(len(x[1]) for x in R)

def ht(h):
    if h is None: return '<span style="color:#A39C8D">varies / see park</span>'
    if isinstance(h, tuple):
        m = h[1]; ft = round(m / 0.3048)
        return f"{m} m / {ft:,} ft"
    return f"{h:,} ft / {round(h * 0.3048)} m"

rows = []; i = 0
for reg, items in R:
    rows.append(("rg", reg))
    for it in items:
        i += 1; rows.append(("f", i, it))

def table(chunk):
    out = '<table class="wf"><tr><th></th><th>#</th><th>Waterfall and where</th><th>State</th><th>Height (approx.)</th><th>Date seen</th></tr>'
    for r in chunk:
        if r[0] == "rg":
            out += f'<tr class="rg"><td colspan="6">{r[1]}</td></tr>'
        else:
            n, (nm, pl, st, h) = r[1], r[2]
            out += f'<tr><td class="k"><i></i></td><td class="n">{n}</td><td class="nm"><b>{nm}</b><span>{pl}</span></td><td class="st">{st}</td><td class="ht">{ht(h)}</td><td class="dt"><s></s></td></tr>'
    return out + "</table>"

# split rows into 3 pages at region boundaries
def split():
    idx = [k for k, r in enumerate(rows) if r[0] == "rg"]
    # page 1: PNW + California + Rockies (24 rows), page 2: Southwest + Midwest + Southeast (21), page 3: Northeast + Canada (13)
    return rows[:idx[2]], rows[idx[2]:idx[5]], rows[idx[5]:]
L1, L2, L3 = split()

# 1 cover
pages.append('''<section class="page cover photo fill"><div class="cphoto"></div><div class="cshade"></div><div class="brand" style="position:relative">HikeSupply Co.</div>
<div class="art bwart"><svg width="440" height="300" viewBox="0 0 440 300" fill="none" stroke="#2C3B2E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M10 290 L10 120 L120 40 L200 40 L200 150"/><path d="M430 290 L430 110 L330 50 L250 50 L250 150"/>
<path d="M200 40 C205 120 205 200 210 260 M215 42 C218 120 220 200 222 262 M230 44 C232 120 234 200 236 262 M245 48 C246 120 246 200 248 260"/>
<path d="M150 270 C180 255 200 262 225 256 S280 262 310 270"/><path d="M120 290 C170 280 200 286 225 282 S300 286 340 292" stroke-dasharray="2 9"/></svg></div>
<div style="position:relative"><h1>Waterfall Chaser&rsquo;s Logbook</h1><p class="sub" style="max-width:6.2in">A bucket list of 50 waterfalls you reach on foot in the US and Canada, with a visit log for each trip, the water safety rules rangers repeat, and tips for catching the falls at their best.</p>
<div class="meta" style="margin-top:22pt"><span>30 printable pages</span><span>Feet and metres</span><span>US and Canada</span></div></div></section>''')

# 2 how to use
page(f'''<div class="kicker">Start here</div><h2>How to use this logbook</h2>
<p class="lead">Some hikers collect summits. You collect falls. This book holds the list, the plan and the memories: tick a waterfall, log the day, colour in a region.</p>
<div class="steps2">
<div><div class="n">1</div><div><h3>Read the safety page first</h3><p>Water and wet rock cause most waterfall accidents. Page 3 sums up what park rangers keep repeating.</p></div></div>
<div><div class="n">2</div><div><h3>Pick your falls</h3><p>The bucket list (pages 6 to 8) has 50 falls in eight regions. Page 4 tells you when the water runs best.</p></div></div>
<div><div class="n">3</div><div><h3>Log each visit</h3><p>Use one log page (10 to 27) per trip: trail, distance, flow, who came, a sketch or a printed photo.</p></div></div>
<div><div class="n">4</div><div><h3>Keep score</h3><p>Colour in a region badge (page 9) when you finish a region, add local falls on page 28 and count it all up on page 29.</p></div></div></div>
<div class="box" style="margin-top:12pt"><h3 style="margin-top:0">How the 50 were chosen</h3><p style="margin:0">Each waterfall can be reached on foot, by a trail or a short walk from the parking area, and is on land open to the public. A few need a permit, a reservation or an entry fee (noted on the list). Heights are the approximate figures usually given by the park or land manager; where the falls has several drops or no single published figure, we say so. Trails, access and fees change, so check the official page before every trip.</p></div>
<div class="box" style="margin-top:0"><h3 style="margin-top:0">Print tips</h3><p style="margin:0">Print on US Letter or A4 at 100% (or &ldquo;fit to page&rdquo;). The printer-friendly files use much less ink. Print extra log pages for as many trips as you like. A photo printed at 4 &times; 6 in (10 &times; 15 cm) fits the photo box.</p></div>
<div class="g2" style="margin-top:6pt">{fx("This logbook belongs to")}{fx("Started on")}</div>
<div class="lab" style="margin-top:12pt">The falls I want to see most, and why</div><div class="notes"></div>''', 2)

# 3 safety
SAF = [
("Stay behind barriers and on the trail", "Railings and fences mark where the ground ends or the rock is unsafe. Edges at the top of falls can be undercut or slippery, and the view is not better a step further."),
("Treat wet rock as ice", "Rock near falls is wet from spray and often covered in moss or algae that is slick even when it looks dry. Most falls happen on rock near the water, not in it."),
("Never climb on a waterfall", "Do not climb the falls or the rocks beside them, and never walk or wade in the stream above the drop. One slip there can carry you over the edge."),
("Respect the current", "Fast water is stronger than it looks, and water near falls is often very cold, even in summer. Cold water can take your breath away and weaken you within minutes. Do not swim where it is not allowed."),
("Watch spring and storm flows", "Snowmelt and heavy rain raise the water fast. Do not cross a swollen stream; wait or turn back. In narrow canyons, a storm miles away can bring a flash flood, so check the forecast."),
("Keep kids and dogs close", "Hold small hands near the edge and keep dogs on a leash where allowed. Children and dogs move fast on slippery ground."),
("Winter means ice", "Spray freezes on trails, steps and railings. Wear traction devices (spikes) if the trail is icy, and stay away from ice formations, which can break."),
("Plan it like any hike", "Water, layers, a light, a map and a turnaround time. Tell someone where you are going. Many popular falls trails are steep on the way back up."),
]
saf = "".join(f'<div><div class="n">{k+1}</div><div><h3>{a}</h3><p>{b}</p></div></div>' for k, (a, b) in enumerate(SAF))
page(f'''{head("Safety", "Waterfall safety", "What park rangers<br>keep repeating")}
<p style="font-size:10.3pt;margin:0 0 4pt">Every year people are hurt or killed at waterfalls, mostly after slipping on wet rock or entering the water above a drop. These rules come from the water safety advice of the National Park Service and the USDA Forest Service.</p>
<div class="th">{saf}</div>
<div class="warn" style="margin-top:10pt"><b>No photo is worth it.</b> Follow every posted sign and closure at the falls you visit, and check the park&rsquo;s own safety page before you go. In an emergency, call 911 (US and Canada).</div>
<div class="lab" style="margin-top:6pt">Safety notes for my next falls (posted rules, closures, ranger tips)</div><div class="notes"></div>''', 3)

# 4 seasons
page(f'''{head("Timing", "When the water runs best", "Check flow before<br>you drive")}
<p class="lead">The same waterfall can be a roaring wall of water in May and a damp streak on the rock in September. Timing is half of waterfall chasing.</p>
<div class="sea">
<div><div class="who">Spring and early summer</div><h3>Snowmelt: the big show</h3><ul><li>Falls fed by mountain snow usually run strongest from late spring into early summer.</li><li>In Yosemite, many falls peak around May and June, and some, like Yosemite Falls, can be dry by late summer.</li><li>Trails can still hold snow or be closed. Spray makes them wet and slippery.</li></ul></div>
<div><div class="who">Summer</div><h3>Warm trails, lower water</h3><ul><li>Rain-fed falls in the East and Midwest change with recent rain: go a day or two after a good rain.</li><li>In the Southwest, the summer monsoon (roughly July to September) brings storms and flash flood risk in canyons.</li></ul></div>
<div><div class="who">Fall</div><h3>Low water, bright leaves</h3><ul><li>Many falls are at their lowest, but autumn colour makes for great photos in the Appalachians, the Northeast and the Great Lakes.</li><li>Shorter days: start early and carry a headlamp.</li></ul></div>
<div><div class="who">Winter</div><h3>Frozen falls</h3><ul><li>Some falls freeze into ice columns, a sight of their own.</li><li>Expect icy trails, closed roads and short days. Bring spikes and warm layers, and stay off the ice.</li></ul></div></div>
<div class="box" style="margin-top:10pt"><h3 style="margin-top:0">How to check current conditions</h3><p style="margin:0">Look at the park or forest&rsquo;s official website for trail conditions, closures and alerts. Many parks post current conditions or webcams. The US Geological Survey publishes real-time streamflow for many rivers at waterdata.usgs.gov, and the weather forecast for the trail (weather.gov, weather.gc.ca) tells you about recent rain and coming storms.</p></div>
<div class="lab" style="margin-top:6pt">My notes on seasons and flow</div><div class="notes"></div>''', 4)

# 5 photo tips
PH = [
("Go early or late", "Soft morning or evening light is kinder than midday sun, and trails are quieter. Overcast days are great for falls: no harsh shadows."),
("Keep the lens dry", "Spray fogs the lens fast. Wipe it with a soft cloth before each shot and keep the phone in a pocket or zip bag between shots."),
("Show the scale", "A person on the trail, a bridge or a tree in the frame shows how big the falls really are, from a safe spot."),
("Try silky water", "Many phones have a long-exposure or &ldquo;live photo&rdquo; mode that turns moving water smooth. Rest the phone on a rock or rail to keep it still."),
("Look for the rainbow", "With the sun behind you, mist often makes a rainbow in the morning or afternoon. Note the time on your log page for next time."),
("Take the photo from the path", "Never step over a railing or onto wet rock for a better angle. A zoomed photo from the trail is a good photo."),
]
ph = "".join(f'<div><div class="n">{k+1}</div><div><h3>{a}</h3><p>{b}</p></div></div>' for k, (a, b) in enumerate(PH))
page(f'''{head("Photos", "Better waterfall photos with any phone", "No special camera<br>needed")}
<div class="lnt">{ph}</div>
<div class="box forest" style="margin-top:12pt"><h3>Drones</h3><p style="margin:0">Launching or flying a drone is not allowed in US national parks, and in Canada&rsquo;s national parks it needs special permission. State, provincial and local parks have their own rules: check before you fly anywhere.</p></div>
<div class="lab" style="margin-top:8pt">Shots I want to get</div><div class="notes"></div>''', 5)

# 6-8 list
page(f'''{head("Bucket list", "50 waterfalls: the West Coast", "Tick it, date it")}
{table(L1)}
<p class="small" style="margin-top:8pt">Heights are approximate figures from the park or land manager and may be given for the main drop or for all tiers. &ldquo;Varies / see park&rdquo; means a series of cascades or no single figure. Permits, reservations, fees and trail access change: check the official page before you go. Havasu Falls lies on the Havasupai Reservation and can only be visited with a reservation from the Havasupai Tribe.</p>
<div class="lab">Falls I want to add to my list</div><div class="notes"></div>''', 6)
page(f'''{head("Bucket list", "50 waterfalls: Rockies to Great Lakes", "Tick it, date it")}
{table(L2)}''', 7)
page(f'''{head("Bucket list", "50 waterfalls: East and Canada", "Tick it, date it")}
{table(L3)}
''', 8)

# 9 badges
def badge(k):
    return f'''<svg viewBox="0 0 120 120" fill="none" stroke="#2C3B2E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
<circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="49" stroke-dasharray="2 5"/>
<circle cx="86" cy="30" r="6"/>
<path d="M22 44 C34 40 44 46 52 44 L52 92"/><path d="M98 46 C88 42 78 47 70 44 L70 92"/>
<path d="M52 44 C56 38 66 38 70 44"/>
<path d="M55 47 L55 84 M61 46 L61 86 M67 47 L67 84"/>
<path d="M40 92 C48 86 54 88 61 86 S74 88 82 92"/><path d="M34 100 C46 96 54 98 61 97 S78 98 88 101"/>
<path d="M50 84 C47 80 47 77 49 75 M72 84 C75 80 75 77 73 75"/>
<path d="M32 42 L32 34 M27 36 L32 22 L37 36Z"/></svg>'''
bd = "".join(f'<div>{badge(k)}<h3>{reg}</h3><p>{len(items)} falls &middot; done on ________</p></div>' for k, (reg, items) in enumerate(R))
page(f'''{head("Regions", "Region badges", "Colour one in when<br>a region is done")}
<p style="font-size:10.3pt;margin:0">Finished every falls in a region? Colour in its badge and write the date. Use any colours you like: blue for the water, green for the trees, your favourite for the sky.</p>
<div class="badges">{bd}</div>
<div class="box" style="margin-top:14pt"><h3 style="margin-top:0">Make your own rules</h3><p style="margin:0">Some chasers count a region when they have seen most of its falls, or swap in local falls they love. It is your list: write your rule here and stick to it.</p></div>
<div class="notes"></div>''', 9)

# 10-27 visit logs
star = '<svg viewBox="0 0 24 24" fill="none" stroke="#2C3B2E" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>'
for k in range(18):
    n = 10 + k
    body = f'''<div class="lgtop"><div class="nm">Waterfall</div><div class="no">Visit<b>{k+1:02d}</b></div></div>
<div class="g2">{fx("Date")}{fx("List number (or own)")}
{fx("Park or forest")}{fx("State or province")}
{fx("Trail")}{fx("Start time / back at")}
{fx("Distance round trip", "<b></b>mi / <b></b>km")}{fx("Elevation gain", "<b></b>ft / <b></b>m")}
{fx("Weather")}{fx("Who came")}</div>
<div class="lab" style="margin-top:12pt">Flow today</div>
<div class="flow"><span>Dry</span><span>Trickle</span><span>Steady</span><span>Strong</span><span>Roaring</span><span>Frozen</span></div>
<div class="pbox" style="height:3.05in;margin-top:12pt"><span>Sketch or photo</span></div>
<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10pt"><div class="lab" style="margin:0">My rating</div><div class="stars">{star*5}</div><div class="lab" style="margin:0">Would go back in</div><div style="font-size:9pt" class="opts"><span>Spring</span><span>Summer</span><span>Fall</span><span>Winter</span></div></div>
<div class="lab" style="margin-top:10pt">Notes: the best view, the trail, what to do next time</div><div class="notes"></div>'''
    page(body, n)

# 28 my own falls
own = '<div class="own h"><span>#</span><span>Waterfall</span><span>Where</span><span>Date</span><span>Notes</span></div>' + "".join(f'<div class="own"><span class="n">{k+1}</span><span></span><span></span><span></span><span></span></div>' for k in range(10))
page(f'''{head("Local falls", "My own falls", "The ones near home<br>count too")}
<p style="font-size:10.3pt;margin:0 0 6pt">Small falls close to home are often the ones you visit most. Add them here, and use a log page for the best trips.</p>
{own}
<div class="lab" style="margin-top:12pt">Falls friends told me about</div><div class="notes"></div>''', 28)

# 29 totals
c50 = "".join(f'<div class="{"ms" if (k+1) % 10 == 0 else ""}">{k+1}</div>' for k in range(50))
rg8 = "".join(f'<div><i></i>{reg}</div>' for reg, _ in R)
page(f'''{head("Totals", "My waterfall count", "Colour a circle<br>for each falls")}
<div class="lab">Bucket list falls seen</div><div class="c50">{c50}</div>
<div class="lab" style="margin-top:14pt">Regions finished</div><div class="rg8">{rg8}</div>
<div class="g2" style="margin-top:12pt">{fx("First falls on the list")}{fx("Date")}
{fx("Latest falls")}{fx("Date")}
{fx("Tallest I have seen")}{fx("Height", "<b></b>ft / <b></b>m")}
{fx("Own falls added (page 28)")}{fx("Total trail miles / km for falls")}
{fx("Favourite falls")}{fx("Why")}
{fx("Best flow I ever saw")}{fx("Best hiking buddy")}</div>
<div class="lab" style="margin-top:12pt">Next on my list</div><div class="notes"></div>''', 29)

# 30 back page with official sources
pages.append('''<section class="page back fill"><div class="brand">HikeSupply Co.</div>
<div><h2>Official sources</h2><p style="font-size:10pt;margin:6pt 0 0;max-width:6.6in">Check these before every trip for trail conditions, closures, permits and safety advice.</p>
<div class="src">
<div><h3>National Park Service</h3><p>Each park&rsquo;s page has conditions, alerts and water safety advice.</p><div class="u">nps.gov</div></div>
<div><h3>USDA Forest Service</h3><p>National forests, including water safety and local ranger district contacts.</p><div class="u">fs.usda.gov</div></div>
<div><h3>Parks Canada</h3><p>Trail reports, closures and safety for Canada&rsquo;s national parks.</p><div class="u">parks.canada.ca</div></div>
<div><h3>State and provincial parks</h3><p>Each state or province runs its own parks, fees and rules.</p><div class="u">Your state or province&rsquo;s parks site</div></div>
<div><h3>Streamflow</h3><p>Real-time river flow from the US Geological Survey.</p><div class="u">waterdata.usgs.gov</div></div>
<div><h3>Weather</h3><p>Forecasts and alerts for the trail, not the nearest town.</p><div class="u">weather.gov &middot; weather.gc.ca</div></div></div></div>
<div><div class="bk">
<div><h3>Hiking Safety Guide</h3><p>The safety basics for every trail, from planning to bad weather.</p><div class="u">hikesupplyco.com</div></div>
<div><h3>Park trip planning guides</h3><p>Yosemite, Yellowstone and Grand Teton, Glacier, Banff and Jasper, Acadia and more: many of these falls are in them.</p><div class="u">hikesupplyco.com</div></div></div>
<p style="margin-top:14pt;font-size:10.5pt">Thank you for buying from a small hiking shop. Happy chasing, and stay behind the railing.</p></div>
<div><p style="font-size:8.4pt;max-width:6.6in">This logbook gives general information for planning hikes to waterfalls. It is not a guarantee of access, trail condition or safety. Heights are approximate. Follow all posted signs and the rules of each park, check conditions with the land manager, and call 911 in an emergency. For personal use: print as many copies as you like. Cover photo: Marije Kouyzer / Pexels.</p>
<p style="font-size:10pt;margin:0;font-weight:600;color:#F5F1EA">hikesupplyco.com</p></div></section>''')

html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../_kit/brand.css">{base}{CSS}</head><body>{"".join(pages)}</body></html>'
open(os.path.join(here, "index.html"), "w").write(html)
print("ok", len(pages))
