"""Generates index.html for p29 (Hike Leader's Kit). Run: python3 gen.py
Base CSS is taken from p28 (same kit blocks: p21 base plus p28 extras), plus the p29 extras below."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
T = "Hike Leader's Kit"
base = "".join(re.findall(r"<style>.*?</style>", open(os.path.join(here, "..", "p28", "index.html")).read(), re.S))

CSS = """<style>
.cover.photo .cphoto{background-position:center 30%}
.rw{display:grid;gap:0 10pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;padding-bottom:4pt;font-size:9pt}
.rw.h{border-bottom:1.5pt solid var(--forest);height:auto !important;padding-bottom:5pt;font:700 7pt/1.2 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--forest)}
.rw .n{font:600 11pt/1 var(--serif);color:var(--clay)}
.rw i{display:block;height:16pt;border-left:0.6pt dashed #DCD5C7}
.fx{display:flex;align-items:flex-end;gap:6pt;height:26pt;border-bottom:0.8pt solid #CFC7B6;font:600 7.6pt/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--forest);padding-bottom:3pt}
.fx .u{margin-left:auto;font-weight:500;color:#8B8577;letter-spacing:.03em;text-transform:none;font-size:8.5pt}
.fx .u b{display:inline-block;width:0.5in}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:0 22pt}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0 16pt}
.card{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:10pt 13pt}
.card h3{margin:0 0 4pt;font-size:13pt}
.card p{margin:0 0 4pt;font-size:9.6pt;line-height:1.42}
.ck{list-style:none;padding:0;margin:2pt 0 0;font-size:9.6pt}
.ck li{display:grid;grid-template-columns:14pt 1fr;gap:5pt;padding:4.4pt 0;border-bottom:0.6pt solid var(--line);line-height:1.32}
.ck li::before{content:"";width:9.5pt;height:9.5pt;border:1.2pt solid var(--forest);border-radius:2pt;background:#fff;margin-top:1pt}
.ckh{font:700 7.5pt/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--clay);margin:10pt 0 2pt}
.ann{background:#fff;border:1.4pt solid var(--forest);border-radius:10pt;padding:12pt 16pt}
.ann .tt{font:600 18pt/1.1 var(--serif);color:var(--forest);border-bottom:0.8pt solid #CFC7B6;height:34pt;display:flex;align-items:flex-end;padding-bottom:4pt;margin-bottom:2pt}
.ann .tt span{font:700 7pt/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--sage);margin-left:auto}
.diff{display:flex;flex-wrap:wrap;gap:4pt 12pt;font-size:9pt;margin:6pt 0 2pt}
.diff span::before{content:"";display:inline-block;width:9pt;height:9pt;border:1.1pt solid var(--forest);border-radius:2pt;margin-right:4pt;vertical-align:-1pt;background:#fff}
.script{border-left:3pt solid var(--forest);padding:2pt 0 2pt 12pt;margin:0 0 9pt}
.script h3{margin:0 0 2pt;font-size:12pt}
.script p{margin:0;font-size:9.9pt;line-height:1.45}
.script p.say{font-style:italic;color:#4A4A46}
.cut{border:1.3pt dashed #9C9483;border-radius:10pt;padding:12pt 15pt;position:relative;background:#fff}
.cut::before{content:"cut here";position:absolute;top:-6pt;right:16pt;background:var(--paper);padding:0 5pt;font:700 6.5pt/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:#9C9483}
.cut h3{margin:0 0 5pt;font-size:13.5pt}
.cut ul{margin:0;padding-left:13pt;font-size:9.4pt;line-height:1.42}
.cut li{margin-bottom:2pt}
.mon{background:#fff;border:1pt solid #CFC7B6;border-radius:8pt;padding:8pt 11pt;display:flex;flex-direction:column}
.mon h3{margin:0;font-size:13pt;border-bottom:1.3pt solid var(--forest);padding-bottom:3pt}
.mon .l{flex:1;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 21pt,#DCD5C7 21pt,#DCD5C7 21.8pt)}
.mg{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:10pt 12pt;height:8.3in}
.th{display:grid;grid-template-columns:1fr 1fr;gap:6pt 16pt}
.th>div{display:grid;grid-template-columns:20pt 1fr;gap:6pt;padding:6.5pt 0;border-bottom:0.6pt solid var(--line)}
.th .n{font:600 13pt/1 var(--serif);color:var(--clay)}
.th h3{margin:0 0 2pt;font-size:11.2pt}
.th p{margin:0;font-size:8.9pt;line-height:1.36;color:#4F4F4B}
.em{display:grid;grid-template-columns:26pt 1fr;gap:8pt;padding:7pt 0;border-bottom:0.6pt solid var(--line)}
.em .n{font:600 17pt/1 var(--serif);color:var(--clay)}
.em h3{margin:0 0 2pt;font-size:12pt}
.em p{margin:0;font-size:9.7pt;line-height:1.42}
.tel{display:grid;grid-template-columns:repeat(4,1fr);gap:8pt;margin-top:6pt}
.tel>div{background:var(--soft);border-radius:8pt;padding:8pt 10pt;height:0.62in;font:700 6.8pt/1.25 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.hc{display:grid;grid-template-columns:0.75in 1.6fr 0.55in 0.55in 0.6in 1.6fr;gap:0 8pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:27pt;padding-bottom:4pt;font-size:9pt}
html.bw .card,html.bw .ann,html.bw .cut,html.bw .mon{background:#fff}
html.bw .tel>div{background:#fff;border:0.8pt solid #999}
html.bw .mon .l{background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 21pt,#999 21pt,#999 21.8pt)}
</style>"""

pages = []
def page(body, n, cls="fill"):
    folio = f'<div class="folio"><span>{T}</span><span>{n}</span></div>' if n else ""
    pages.append(f'<section class="page {cls}">{body}{folio}</section>')
def head(kicker, title, right):
    return f'<div class="ph"><div><div class="kicker" style="margin-bottom:5pt">{kicker}</div><h2>{title}</h2></div><div class="r">{right}</div></div>'
def ck(items):
    return '<ul class="ck">' + "".join(f"<li><span>{t}</span></li>" for t in items) + "</ul>"
def rows(cols, header, n, h):
    out = f'<div class="rw h" style="grid-template-columns:{cols}">' + "".join(f"<span>{x}</span>" for x in header) + "</div>"
    for i in range(n):
        cells = "".join("<span></span>" for _ in header)
        if header[0] == "#": cells = f'<span class="n">{i+1}</span>' + "".join("<span></span>" for _ in header[1:])
        out += f'<div class="rw" style="grid-template-columns:{cols};height:{h}pt">' + cells + "</div>"
    return out
def fx(label, unit=""):
    return f'<div class="fx">{label}{f"<span class=u>{unit}</span>" if unit else ""}</div>'

# 1 cover
pages.append('''<section class="page cover photo fill"><div class="cphoto"></div><div class="cshade"></div><div class="brand" style="position:relative">HikeSupply Co.</div>
<div class="art bwart"><svg width="460" height="300" viewBox="0 0 460 300" fill="none" stroke="#2C3B2E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M0 250 L120 120 L190 180 L280 70 L380 190 L460 130"/>
<path d="M40 280 C120 250 200 270 260 230 S380 200 440 160" stroke-dasharray="2 10"/>
<circle cx="120" cy="252" r="7"/><path d="M120 259 v12 M113 264 h14 M120 271 l-6 10 M120 271 l6 10"/>
<circle cx="200" cy="248" r="7"/><path d="M200 255 v12 M193 260 h14 M200 267 l-6 10 M200 267 l6 10"/>
<circle cx="280" cy="222" r="7"/><path d="M280 229 v12 M273 234 h14 M280 241 l-6 10 M280 241 l6 10"/>
<circle cx="360" cy="196" r="7"/><path d="M360 203 v12 M353 208 h14 M360 215 l-6 10 M360 215 l6 10"/></svg></div>
<div style="position:relative"><h1>Hike Leader&rsquo;s Kit</h1><p class="sub" style="max-width:6.2in">Group hike planner, roster and trailhead checklists for club and Meetup leaders, scout and youth group adults, and the friend who plans the weekend hike. Plan it, brief it, count everyone back.</p>
<div class="meta" style="margin-top:22pt"><span>22 printable pages</span><span>Miles and km</span><span>US and Canada</span></div></div></section>''')

# 2 how to use
page(f'''<div class="kicker">Start here</div><h2>How to use this kit</h2>
<p class="lead">Leading a group hike is mostly paperwork you do in your head: who is coming, how far, when to turn back, who walks last. This kit puts it on paper so nothing is forgotten and anyone can step in as co-leader.</p>
<div class="steps2">
<div><div class="n">1</div><div><h3>Before the hike</h3><p>Choose a hike that suits the slowest member (page 3), send the announcement (page 4), work through the leader checklist (page 5) and collect sign-ups (page 6).</p></div></div>
<div><div class="n">2</div><div><h3>At the trailhead</h3><p>Sort the cars (page 7), check the group gear (page 8), read the briefing out loud (page 9) and start the head count log (page 10).</p></div></div>
<div><div class="n">3</div><div><h3>On the trail</h3><p>Carry the turnaround card (page 11) and the emergency page (page 12). Leave the trip plan (page 13) with someone at home before you go.</p></div></div>
<div><div class="n">4</div><div><h3>After the hike</h3><p>Fill in the short report (page 14), add the hike to your season calendar and history log (pages 15 to 18) and pick the next theme (page 19).</p></div></div></div>
<div class="box" style="margin-top:12pt"><h3 style="margin-top:0">Who it is for</h3><p style="margin:0">Hiking club and Meetup organizers, scout and youth group adults, church and work groups, and friends who take turns planning. It fits day hikes for groups of about 4 to 15 people. It is a planning tool, not training: a first-aid course (wilderness first aid if you can) is the best thing any leader can add.</p></div>
<div class="box" style="margin-top:0"><h3 style="margin-top:0">Print tips</h3><p style="margin:0">Print on US Letter or A4 at 100% (or "fit to page"). The printer-friendly files use much less ink. Print the roster, briefing, head count and report pages for every hike. A clipboard and a pencil work in cold or wet weather.</p></div>
<div class="warn"><b>One rule above all:</b> the group is only as fast as its slowest member, and nobody hikes alone. Everything in this kit comes back to that.</div>
<div class="g2" style="margin-top:6pt">{fx("This kit belongs to")}{fx("Group or club")}</div>''', 2)

# 3 choosing a hike
page(f'''{head("Plan", "Choosing a hike for a group", "Plan for the<br>slowest hiker")}
<p class="lead">Pick a hike the least experienced person can finish with energy left. A hike that is easy for the leader can be a long, hard day for a new member.</p>
<div class="two">
<div><span class="tag">Distance and climb</span><h3>Think in hours, not miles</h3><p>Groups move slower than one hiker: more breaks, more stops to regroup. As a rough planning pace for a mixed group, use about 1.5 mph (2.5 km/h) on easy trail, plus about 30 minutes for every 1,000 ft (300 m) of climb, plus breaks. Adjust it after your first hikes together.</p></div>
<div><span class="tag">Daylight</span><h3>Finish with light to spare</h3><p>Check the sunset time for the trail and date. Plan to be back at the cars at least one hour before sunset, and set a turnaround time that makes that true even if the group is slow. Everyone carries a headlamp anyway.</p></div>
<div><span class="tag">Rules</span><h3>Group size and permits</h3><p>Many wilderness areas limit group size, often to 12 people or fewer, and some parks need a permit or reservation for organized groups, or a commercial permit if anyone is paid. Rules differ by place: check with the park or forest office before you announce.</p></div>
<div><span class="tag">Trail</span><h3>Know the route yourself</h3><p>Hike or scout the route first if you can. Note the junctions, water, toilets, exposed or steep parts, bail-out points and where phones have signal. Check recent trail reports and closures on the official site.</p></div></div>
<div class="lab" style="margin-top:12pt">Hike planning worksheet</div>
<div class="g2">{fx("Trail and area")}{fx("Date")}
{fx("Round trip", "<b></b>mi / <b></b>km")}{fx("Elevation gain", "<b></b>ft / <b></b>m")}
{fx("Moving time estimate")}{fx("Plus breaks and regroups")}
{fx("Sunrise / sunset")}{fx("Turnaround time")}
{fx("Group size limit here")}{fx("Permit or reservation needed?")}
{fx("Land manager phone")}{fx("Closures or warnings checked on")}
{fx("Bail-out points")}{fx("Where phones have signal")}</div>
<div class="lab" style="margin-top:10pt">Notes about the route</div><div class="notes"></div>''', 3)

# 4 announcement template
page(f'''{head("Invite", "Hike announcement", "Copy it into your<br>email, chat or Meetup")}
<p style="font-size:10pt;margin:0 0 8pt">A clear invite brings the right people. Say honestly how hard it is: a hiker who knows what to expect is a hiker who finishes.</p>
<div class="ann"><div class="tt">Hike name<span>Fill in</span></div>
<div class="g2">{fx("Date")}{fx("Meet at (time)")}
{fx("Meeting point")}{fx("Start hiking at")}
{fx("Distance", "<b></b>mi / <b></b>km")}{fx("Elevation gain", "<b></b>ft / <b></b>m")}
{fx("Expected pace")}{fx("Back at the cars by")}</div>
<div class="lab">Difficulty</div><div class="diff"><span>Easy: mostly flat, short</span><span>Moderate: some steady climbs</span><span>Hard: long day, steep or rough trail</span></div>
<div class="lab">What to bring</div><div class="diff"><span>2 L (2 qt) water or more</span><span>Lunch and snacks</span><span>Rain jacket</span><span>Warm layer</span><span>Headlamp</span><span>Hiking shoes with grip</span><span>Sun hat and sunscreen</span><span>Any personal medicine</span><span>Phone, charged</span></div>
<div class="lab">Turn-back rule</div><div style="font-size:9.6pt;line-height:1.42">We turn around at <b>________</b> wherever we are, or earlier if the weather turns or anyone is unwell. The leader decides and nobody is left behind.</div>
{fx("Dogs allowed?")}{fx("Kids welcome? (age)")}
{fx("Carpool from")}{fx("Sign up by (date) with")}
{fx("Leader and phone")}{fx("Cancellation: how and when you will hear")}</div>
<div class="lab" style="margin-top:10pt">Extra details (parking fee, toilets, what happens after)</div><div class="notes"></div>''', 4)

# 5 leader checklist
page(f'''{head("Prepare", "Leader&rsquo;s pre-hike checklist", "Week before, day before,<br>morning of")}
<div class="g2"><div>
<div class="ckh">A week before</div>
{ck(["Route checked on the official site: open, no closures", "Group size limit and any permit or reservation sorted", "Announcement sent with the honest difficulty", "Co-leader or sweep chosen (page 9)", "Sign-up list started (page 6)", "Carpool plan started (page 7)", "Parking: fee, pass and size of the lot checked", "First-aid kit restocked and in date"])}
<div class="ckh">The day before</div>
{ck(["Weather forecast for the trail, not the town", "Go or no-go decided; cancel early if needed", "Final roster with emergency contacts printed", "Reminder sent: time, place, what to bring", "Trip plan left with someone at home (page 13)", "Phone, headlamp and power bank charged", "Map downloaded or printed, plus compass"])}
</div><div>
<div class="ckh">Morning of</div>
{ck(["Check the forecast and any alerts again", "Pack the group gear (page 8)", "Roster, briefing and head count pages on a clipboard", "Arrive early at the meeting point", "Count heads and match names to the roster", "Check everyone has water, layers and food", "Check footwear: no sandals on rough trail", "Ask about anything the leader should know", "Agree who sweeps and set the turnaround time", "Read the briefing (page 9)", "Note the start time and count (page 10)"])}
<div class="ckh">If you are not sure</div>
<p style="font-size:9.6pt;line-height:1.42;margin:4pt 0 0">A shorter hike, an earlier turnaround or a cancelled hike is always a good call. Nobody remembers the hike you cut short; everyone remembers a rescue.</p>
</div></div>
<div class="lab" style="margin-top:10pt">My own additions</div><div class="notes"></div>''', 5)

# 6 roster
page(f'''{head("Sign-up", "Sign-up and roster", "Bring it on the hike,<br>shred it after")}
<div class="g3" style="margin-bottom:4pt">{fx("Hike")}{fx("Date")}{fx("Leader / sweep")}</div>
{rows("18pt 1.3fr 1fr 1.5fr 0.8in 1.3fr", ["#", "Name", "Phone", "Emergency contact and phone", "Experience", "Notes they chose to share"], 15, 30)}
<p class="small" style="margin-top:8pt">Ask only what you need for the hike. Health notes are optional and are the person's own choice to share (for example "carries an epinephrine auto-injector in the top pocket"). Keep this page private and destroy it after the hike.</p>''', 6)

# 7 carpool
cars = ""
for k in range(1, 5):
    cars += f'''<div class="card"><h3>Car {k}</h3>
{fx("Driver and phone")}{fx("Leaves from, at")}
{fx("Seats free")}{fx("Passengers")}<div class="fx"></div>{fx("Parking pass or fee")}</div>'''
page(f'''{head("Travel", "Carpool and trailhead parking", "Fewer cars,<br>easier parking")}
<p style="font-size:10pt;margin:0 0 8pt">Trailhead lots fill early and many are small. Fewer cars help the trail and make the head count easy: everyone who arrives together leaves together.</p>
<div class="g2" style="gap:10pt 14pt">{cars}</div>
<div class="g2" style="margin-top:8pt">{fx("Trailhead name and address")}{fx("Backup parking")}
{fx("Pass or fee needed")}{fx("Drive time")}</div>
<div class="box" style="margin-top:10pt"><h3 style="margin-top:0">Good carpool habits</h3><p style="margin:0">Agree on sharing gas costs before the day. Park only in marked spaces and never block gates or other cars. Drivers wait at the lot until every passenger is back. No car leaves until the leader has counted everyone out.</p></div>''', 7)

# 8 group gear
page(f'''{head("Gear", "Group gear checklist", "Leader, sweep<br>and every hiker")}
<div class="g2"><div>
<div class="ckh">The leader carries</div>
{ck(["Map of the area and a compass, plus the route on a phone", "This kit: roster, briefing, head count, emergency page", "First-aid kit sized for the group", "Whistle", "Headlamp and spare batteries or power bank", "Extra water, 1 L (1 qt) or more", "Extra snacks", "Spare warm layer and hat", "Emergency blanket or bivy", "Pen or pencil", "Satellite messenger or beacon if there is no signal"])}
</div><div>
<div class="ckh">The sweep carries</div>
{ck(["Phone with the leader's number and the roster", "Whistle", "Small first-aid kit", "Headlamp", "Copy of the route and the turnaround time"])}
<div class="ckh">Every hiker brings</div>
{ck(["Water: about 2 L (2 qt) for a day hike, more in heat", "Food for the day plus a spare snack", "Rain jacket and a warm layer", "Headlamp", "Sun protection", "Shoes with good grip", "Own medicine, and tell the leader where it is"])}
</div></div>
<div class="lab" style="margin-top:10pt">Extras for this hike (season, water crossing, snow)</div><div class="notes"></div>''', 8)

# 9 briefing script
page(f'''{head("Trailhead", "Trailhead briefing", "Read it out loud,<br>about 3 minutes")}
<p style="font-size:10pt;margin:0 0 10pt">Gather everyone in a circle before you start. Fill in the blanks the night before.</p>
<div class="script"><h3>1. Welcome and names</h3><p class="say">"Welcome! Quick round of names. I am ________, your leader. ________ is our sweep today: they walk last and nobody walks behind them."</p></div>
<div class="script"><h3>2. The route</h3><p class="say">"We hike ______ mi (______ km) with about ______ ft (______ m) of climb. We should be back here by ______. The hardest part is ______."</p></div>
<div class="script"><h3>3. Pace and regroup points</h3><p class="say">"We go at the pace of the slowest person, and that is fine. Stay between me and the sweep. We stop and wait at every junction and at ______. If you need a break, a toilet stop or you feel unwell, tell me or the sweep: no one gets left."</p></div>
<div class="script"><h3>4. Turnaround</h3><p class="say">"Our turnaround time is ______. We turn back then wherever we are, or earlier for weather or if anyone is struggling."</p></div>
<div class="script"><h3>5. If you get separated</h3><p class="say">"If you lose the group, stop and stay where you are. Do not try to catch up on a different trail. Call or text me. Three blasts on a whistle means 'I need help'. We will come back for you."</p></div>
<div class="script"><h3>6. Leave No Trace</h3><p class="say">"Stay on the trail and walk single file on narrow paths. Pack out everything, including food scraps. Keep voices down near wildlife and other hikers, and give animals plenty of space."</p></div>
<div class="script"><h3>7. Last checks</h3><p class="say">"Everyone has water, a layer and a headlamp? Anything I should know about? Then let's count off: ______ people. Let's go."</p></div>
<div class="lab" style="margin-top:4pt">Extra points for this hike</div><div class="notes"></div>''', 9)

# 10 head count log
hc = '<div class="hc rw h" style="height:auto"><span>Time</span><span>Place</span><span>Count</span><span>Of</span><span>All ok?</span><span>Notes</span></div>'
hc += '<div class="hc"><span></span><span></span><span></span><span></span><span></span><span></span></div>' * 17
page(f'''{head("On the trail", "Head count and regroup log", "Count at every<br>stop and junction")}
<div class="g3" style="margin-bottom:6pt">{fx("Hike")}{fx("Date")}{fx("Started with (people)")}</div>
{hc}
<div class="g3" style="margin-top:8pt">{fx("Start time")}{fx("Turnaround reached at")}{fx("All back at cars at")}</div>
<p class="small" style="margin-top:6pt">Count at the start, at every junction, at lunch, at the turnaround and at the cars. If the count is short, stop the group and follow page 12.</p>''', 10)

# 11 turnaround card
page(f'''{head("Decide", "Turnaround and weather card", "Cut out and keep<br>in your pocket")}
<p style="font-size:10pt;margin:0 0 12pt">Decide the turnaround rules at home, when nobody is tired or excited about the summit. On the trail, the card decides.</p>
<div class="cut"><h3>We turn back if any of these is true</h3>
<div class="g2"><ul>
<li>It is our turnaround time: ________</li>
<li>Thunder is heard. When thunder roars, lightning is close enough to strike: get off summits, ridges and open ground</li>
<li>The weather is worse than forecast: strong wind, heavy rain, snow, fog on an exposed route</li>
<li>Anyone is hurt, sick, very cold, dizzy or confused</li></ul>
<ul>
<li>Anyone is out of water or food</li>
<li>We are much slower than planned and will not be back an hour before sunset</li>
<li>The trail is unsafe: ice, high water at a crossing, washout</li>
<li>The leader or sweep has a bad feeling. No vote needed</li></ul></div></div>
<div class="cut" style="margin-top:16pt"><h3>Wallet card: this hike</h3>
<div class="g2">{fx("Hike")}{fx("Date")}{fx("Turnaround time")}{fx("Sunset")}{fx("Leader phone")}{fx("Sweep phone")}{fx("People in group")}{fx("Emergency number: 911")}</div></div>
<div class="box" style="margin-top:16pt"><h3 style="margin-top:0">How to turn a group around</h3><p style="margin:0">Say it early, calmly and as a plan, not a failure: "We have reached our turnaround, so lunch here and we head down at ____." Do not split the group so some can go on. The summit will still be there next time.</p></div>
<div class="lab" style="margin-top:6pt">Notes</div><div class="notes"></div>''', 11)

# 12 if something goes wrong
page(f'''{head("Emergency", "If something goes wrong", "Stop, think,<br>then act")}
<div class="em"><div class="n">1</div><div><h3>Stop and keep the group together</h3><p>Stop everyone in a safe spot. Count heads. Do not let others wander off to look for help or for a missing hiker.</p></div></div>
<div class="em"><div class="n">2</div><div><h3>Make the scene safe</h3><p>Look for falling rock, traffic, water, lightning or cold before you go to someone who is hurt. Do not become a second patient.</p></div></div>
<div class="em"><div class="n">3</div><div><h3>Care for the person</h3><p>Give the first aid you are trained to give. Keep them warm and dry: put something between them and the ground. Do not move someone with a possible head, neck or back injury unless they are in danger where they are.</p></div></div>
<div class="em"><div class="n">4</div><div><h3>Call for help early</h3><p>Call 911 in the US and Canada. If there is no signal, try from higher ground, send a text, or use a satellite messenger. One person calls; give the details below. Stay on the line and keep the phone's battery for rescuers.</p></div></div>
<div class="em"><div class="n">5</div><div><h3>Someone missing?</h3><p>Go back to the last place you saw them as a group and blow three whistle blasts. If you do not find them quickly, call 911: it is better to call early.</p></div></div>
<div class="em"><div class="n">6</div><div><h3>Never leave anyone alone</h3><p>If people must go for help, send at least two together, with a written note of the location and the person's condition. Someone stays with the injured person.</p></div></div>
<div class="lab" style="margin-top:10pt">Tell rescuers</div>
<div class="tel"><div>Exact location: trail, landmark, GPS coordinates</div><div>What happened and when</div><div>Number of people hurt and how</div><div>Group size, gear, weather now</div></div>
<div class="g2" style="margin-top:6pt">{fx("Our location (coordinates)")}{fx("Park or ranger phone")}</div>
<div class="lab" style="margin-top:8pt">Notes and other numbers (park dispatch, nearest hospital)</div><div class="notes"></div>
<p class="small" style="margin-top:4pt">This page is not first-aid training. Take a first-aid or wilderness first-aid course, and follow the advice of the 911 operator and rescuers.</p>''', 12)

# 13 trip plan
page(f'''{head("Stay safe", "Trip plan", "Leave it with someone<br>who is not hiking")}
<p style="font-size:10pt;margin:0 0 6pt">Give this page (or a photo of it) to someone at home. If you are not back, they call for help: that is how rescuers know where to look.</p>
<div class="g2">{fx("Group leader")}{fx("Leader phone")}
{fx("Co-leader / sweep")}{fx("Sweep phone")}
{fx("Trail and trailhead")}{fx("Park, forest or area")}
{fx("Date")}{fx("Start hiking at")}
{fx("Route (and any planned side trip)")}{fx("Number of people")}
{fx("Car(s): make, colour, plate")}{fx("Where parked")}
{fx("Expected back at the cars")}{fx("Expected home")}</div>
<div class="box" style="margin-top:12pt"><h3 style="margin-top:0">If we are not back</h3>
<div class="g2">{fx("Call the group if no word by")}{fx("Then call 911 or the park at")}
{fx("Park or ranger station phone")}{fx("Local sheriff or police (non-emergency)")}</div></div>
<div class="lab">Group members (or attach the roster)</div>
<div class="g2"><div class="fx"></div><div class="fx"></div><div class="fx"></div><div class="fx"></div><div class="fx"></div><div class="fx"></div><div class="fx"></div><div class="fx"></div></div>
<div class="lab" style="margin-top:8pt">Gear the group carries (colours of jackets and tents help searchers)</div><div class="notes"></div>
<div class="fx">Left with (name and phone)</div>''', 13)

# 14 post-hike report
page(f'''{head("After", "Post-hike report", "Five minutes tonight,<br>a better next hike")}
<div class="g2">{fx("Hike")}{fx("Date")}
{fx("Started with (people)")}{fx("Finished with (people)")}
{fx("Distance", "<b></b>mi / <b></b>km")}{fx("Total time")}
{fx("Leader")}{fx("Sweep")}
{fx("Weather")}{fx("Trail conditions")}</div>
<div class="lab">How it went</div><div class="diff"><span>Too easy</span><span>About right</span><span>Too hard</span><span>Pace was fine</span><span>Too many stops</span><span>Too few stops</span></div>
<div class="lab">Issues and near misses (blisters, wrong turn, someone too slow, gear left behind)</div><div class="notes" style="flex:0 0 1.3in"></div>
<div class="lab">What we would do differently</div><div class="notes" style="flex:0 0 1in"></div>
<div class="lab">Ideas and requests from the group</div><div class="notes" style="flex:0 0 1in"></div>
<div class="lab">Follow-ups (thank-you message, photos, lost and found, report trail problems to the land manager)</div>
{ck(["", "", ""])}
<div class="notes"></div>''', 14)

# 15-16 season calendar
MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
for k in range(2):
    ms = "".join(f'<div class="mon"><h3>{m}</h3><div class="l"></div></div>' for m in MON[6 * k:6 * k + 6])
    page(f'''{head("Season calendar", "Hike calendar" if k == 0 else "Hike calendar, continued", "January to June" if k == 0 else "July to December")}
<p style="font-size:9.6pt;margin:0 0 8pt">Write each planned hike: date, trail, leader. Mark holidays, park closures and permit dates.</p>
<div class="mg">{ms}</div>''', 15 + k)

# 17-18 history log
for k in range(2):
    page(f'''{head("History", "Hike history log" if k == 0 else "Hike history log, continued", "Every group hike<br>in one place")}
{rows("0.7in 1.7fr 0.75in 0.5in 1fr 1fr 1.2fr", ["Date", "Trail", "Distance", "Group", "Leader", "Sweep", "Notes"], 21, 28)}''', 17 + k)

# 19 themes
TH = [
 ("Sunrise hike", "Short trail to a viewpoint, start in the dark with headlamps, coffee at the top."),
 ("Waterfall hike", "Pick a falls with a safe, fenced viewpoint. Best after spring melt or rain."),
 ("Trail clean-up", "Bring bags and gloves, check with the land manager first, log what you collect."),
 ("Beginner day", "Under 3 mi (5 km), little climb, lots of stops to teach pace, layers and water."),
 ("First snow walk", "An easy, well-marked trail; traction for shoes, extra layers, short day."),
 ("Wildflower walk", "Peak bloom on a meadow trail. Photos only, no picking."),
 ("Bird walk", "Slow pace, binoculars, a local birder as guest. Early morning is best."),
 ("Fall colour hike", "A loop through hardwoods at peak colour. Wear bright colours in hunting season."),
 ("Full moon walk", "Easy, familiar trail only, everyone with a headlamp, back by a set time."),
 ("History hike", "Old roads, mines, homesteads or a fire tower. Read up and share a story."),
 ("Lake loop and picnic", "Flat and family friendly; lunch by the water, pack out everything."),
 ("Map and compass day", "Practice on an easy, well-marked trail. Each person leads one section."),
 ("Leave No Trace day", "Teach one principle at each stop. Ends with a short litter pick."),
 ("Summit goal", "For a fit group only: a longer climb with a firm turnaround time."),
 ("Kids and family hike", "Short, with a goal (creek, bridge, big rock). Snacks every 30 minutes."),
 ("Dog-friendly hike", "Only where dogs are allowed, on leash, with water and bags for the dog."),
 ("New members' hike", "Easy route, name game at the start, a buddy for each new hiker."),
 ("Park passport day", "Visit a new state or national park and get the passport stamp."),
 ("Solstice or equinox hike", "Mark the season: shortest day, longest day or first day of fall."),
 ("Thank-you hike", "For volunteers, sweeps and regular members. Favourite trail, treats after."),
]
th = "".join(f'<div><div class="n">{i+1}</div><div><h3>{a}</h3><p>{b}</p></div></div>' for i, (a, b) in enumerate(TH))
page(f'''{head("Ideas", "20 hike themes for groups", "Give people a reason<br>to sign up")}
<div class="th">{th}</div>
<div class="lab" style="margin-top:10pt">Our ideas for next season</div><div class="notes"></div>''', 19)

# 20 waivers and insurance
page(f'''{head("Good to know", "Waivers, insurance and rules", "We do not provide<br>legal documents")}
<p class="lead">This kit has no waiver or release form on purpose. The right form depends on your club, your state or province and where you hike.</p>
<div class="two">
<div><span class="tag">Clubs and Meetups</span><h3>Use your group&rsquo;s own forms</h3><p>Many hiking clubs and national organizations have their own sign-in sheet, waiver and leader rules. Use those, and ask your club how they want them kept.</p></div>
<div><span class="tag">Scouts and youth groups</span><h3>Follow your organization</h3><p>Youth organizations have their own rules on adult-to-youth ratios, training, permission forms and medical forms. Those always come first.</p></div>
<div><span class="tag">Insurance</span><h3>Ask before, not after</h3><p>Some clubs carry liability insurance for leaders; informal groups often have none. If you are unsure, ask your club or an insurance professional before you lead.</p></div>
<div><span class="tag">Money</span><h3>Paid trips are different</h3><p>Charging people to lead a hike can need a commercial or special use permit on public land. Ask the park or forest office first.</p></div></div>
<div class="lab" style="margin-top:12pt">Our group&rsquo;s rules and forms</div>
<div class="g2">{fx("Waiver or sign-in form used")}{fx("Where forms are kept")}
{fx("Leader training required")}{fx("Ratio for youth hikes")}
{fx("Insurance through")}{fx("Who to report incidents to")}</div>
<div class="lab" style="margin-top:10pt">Notes</div><div class="notes"></div>
<p class="small">This page is general information, not legal advice.</p>''', 20)

# 21 sources
page(f'''{head("Sources", "Official sources", "Check before<br>every hike")}
<p class="lead">Rules on group size, permits, fires, dogs and closures change and differ by place. These are the places to check.</p>
<div class="res">
<div><h3>National Park Service</h3><p>Each park&rsquo;s own page lists trail conditions, closures, group size limits and permits for organized groups.</p><div class="u">nps.gov</div></div>
<div><h3>USDA Forest Service</h3><p>National forests and wilderness areas, including group size limits and special use permits. Call the local ranger district.</p><div class="u">fs.usda.gov</div></div>
<div><h3>Bureau of Land Management</h3><p>Public lands across the West, with their own permit rules for groups and events.</p><div class="u">blm.gov</div></div>
<div><h3>Parks Canada</h3><p>National parks in Canada: trail reports, closures, group rules and reservations.</p><div class="u">parks.canada.ca</div></div>
<div><h3>State and provincial parks</h3><p>Each state or province runs its own parks, with their own group and permit rules.</p><div class="u">Your state or province&rsquo;s parks site</div></div>
<div><h3>Weather</h3><p>Forecasts for the trail, not the nearest town, plus alerts and lightning safety.</p><div class="u">weather.gov &middot; weather.gc.ca</div></div>
<div><h3>Leave No Trace</h3><p>The seven principles, with advice for groups and trainings for leaders.</p><div class="u">lnt.org</div></div>
<div><h3>First-aid training</h3><p>First-aid and wilderness first-aid courses run by the Red Cross and other training groups.</p><div class="u">redcross.org &middot; redcross.ca</div></div></div>
<div class="lab" style="margin-top:12pt">Local contacts for our usual trails</div>
<div class="g2">{fx("Ranger station")}{fx("Phone")}{fx("Ranger station")}{fx("Phone")}{fx("Trail reports site")}{fx("Club contact")}</div>
<div class="notes"></div>''', 21)

# 22 back page
pages.append('''<section class="page back fill"><div class="brand">HikeSupply Co.</div>
<div><h2>Lead well, come back together</h2>
<div class="bk" style="margin-top:14pt">
<div><h3>Hiking Safety Guide</h3><p>The safety basics every hiker in your group should know, from planning to bad weather.</p><div class="u">hikesupplyco.com</div></div>
<div><h3>Hiking Emergency Checklist</h3><p>A clear checklist of what to carry and what to do when a hike goes wrong.</p><div class="u">hikesupplyco.com</div></div></div>
<p style="margin-top:22pt;font-size:11pt;max-width:6.4in">Thank you for buying from a small hiking shop, and thank you for being the person who gets others outside.</p></div>
<div><p style="font-size:8.6pt;max-width:6.6in">This kit gives general planning information for day hikes. It is not first-aid training or legal advice. Follow the rules of each park and your own organization, check conditions with the land manager, and call 911 in an emergency. Paces and amounts are approximate. For personal and group use: print as many copies as you like for the hikes you lead. Cover photo: Vincent Alexander / Pexels.</p>
<p style="font-size:10pt;margin:0;font-weight:600;color:#F5F1EA">hikesupplyco.com</p></div></section>''')

html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../_kit/brand.css">{base}{CSS}</head><body>{"".join(pages)}</body></html>'
open(os.path.join(here, "index.html"), "w").write(html)
print("ok", len(pages))
