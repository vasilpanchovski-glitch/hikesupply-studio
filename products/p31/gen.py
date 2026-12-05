"""Generates index.html for p31 (Big Hike Training Plan, 12 weeks). Run: python3 gen.py
Base CSS from p30 (p29 base + p30 extras), stick figures from p05, plus the p31 extras below.
Facts: CDC Yellow Book (altitude illness), Physical Activity Guidelines for Americans, NPS Ten Essentials,
NPS Grand Canyon hike smart (water and salty food), Naismith's rule for time estimates."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
T = "Big Hike Training Plan"
base = "".join(re.findall(r"<style>.*?</style>", open(os.path.join(here, "..", "p30", "index.html")).read(), re.S))
# stick figure helpers and drawings from p05 (our own drawings)
src = open(os.path.join(here, "..", "p05", "gen.py")).read()
exec(src[src.index("# ---------- stick figures ----------"):src.index("# ---------- pages ----------")])

def arrow_down(x, y1, y2): return f'<path d="M{x} {y1} V{y2} M{x-4} {y2-5} L{x} {y2} L{x+4} {y2-5}" stroke="{C}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
SV["stepdown"] = fig(dict(head=(42, 9), neck=(42, 18), hip=(43, 46), knee=(46, 58), foot=(42, 70), bknee=(56, 58), bfoot=(66, 82),
                          elbow=(36, 31), hand=(30, 42), belbow=(48, 31), bhand=(56, 40)),
                     ground() + f'<rect x="18" y="70" width="40" height="22" rx="2" fill="#DCD5C7" stroke="{G}" stroke-width="1.6"/>' + arrow_down(82, 62, 84))
SV["carry"] = fig(dict(stand, knee=(56, 71), foot=(62, 90), bknee=(46, 72), bfoot=(38, 90), elbow=(47, 38), hand=(46, 55), belbow=(57, 38), bhand=(62, 50)),
                  ground() + f'<rect x="38" y="55" width="15" height="17" rx="3" fill="#DCD5C7" stroke="{G}" stroke-width="1.8"/><path d="M42 55 Q45.5 50 49 55" stroke="{G}" stroke-width="1.8" fill="none"/>')

CSS = """<style>
.cover.photo .cphoto{background-position:center 100%}
.cover.photo .cshade{background:linear-gradient(180deg,rgba(20,38,30,.5) 0%,rgba(20,38,30,0) 14%,rgba(20,38,30,0) 58%,rgba(20,38,30,.8) 75%,rgba(20,38,30,.96) 100%)}
.lv{width:100%;table-layout:fixed;border-collapse:collapse;font-size:9.4pt;margin:2pt 0 0}
.lv th{padding:5pt 5pt;font-size:6.9pt;vertical-align:bottom}
.lv td{padding:5.6pt 5pt;border-bottom:0.6pt solid var(--line);vertical-align:middle;line-height:1.25}
.lv td.w{font:600 14pt/1 var(--serif);color:var(--clay);width:26pt;text-align:center}
.lv td.f{font-weight:600;color:var(--forest)}
.lv td.f span{display:block;font:500 8pt/1.25 var(--sans);color:#6B6B66}
.lv td.u{white-space:nowrap}
.lv td.u span{display:block;color:#6B6B66;font-size:8.2pt}
.lv td.k{width:16pt}.lv td.k i{display:block;width:10pt;height:10pt;border:1.2pt solid var(--forest);border-radius:2pt;background:#fff}
.lv tr.ez td{background:#F1ECE2}
.lv tr.ts td{background:#F6E7DF}
.lv tr.gw td{background:var(--forest);color:var(--stone)}
.lv tr.gw td.f,.lv tr.gw td.w{color:var(--stone)}.lv tr.gw td span,.lv tr.gw td.f span{color:#CFD6CC}
.lvh{display:flex;gap:10pt;margin:0 0 6pt}
.lvh>div{flex:1;background:var(--soft);border-radius:8pt;padding:8pt 11pt;font-size:9.3pt;line-height:1.38}
.lvh b{display:block;font:700 7pt/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:var(--clay);margin-bottom:3pt}
.key{display:flex;gap:14pt;font:600 7.6pt/1 var(--sans);letter-spacing:.06em;color:#5F5F5A;margin:6pt 0 0}
.key span::before{content:"";display:inline-block;width:10pt;height:10pt;border-radius:2pt;margin-right:5pt;vertical-align:-2pt}
.key .a::before{background:#F1ECE2}.key .b::before{background:#F6E7DF}.key .c::before{background:var(--forest)}
.dt4{display:grid;grid-template-columns:1fr 1fr;gap:10pt 14pt}
.dt4>div{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:11pt 13pt}
.dt4 .tg{font:700 7pt/1 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:var(--clay);margin-bottom:4pt}
.dt4 h3{margin:0 0 4pt;font-size:13.5pt}
.dt4 p{margin:0;font-size:9.9pt;line-height:1.45}
.wkg{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:4pt;margin:2pt -4pt 0;font-size:8.6pt}
.wkg th{border:0;padding:2pt 4pt;text-align:center;font-size:7pt}
.wkg th:first-child{text-align:left}
.wkg td{border:1pt solid #CFC7B6;border-radius:6pt;background:#fff;text-align:center;padding:7pt 3pt;line-height:1.25;height:34pt;vertical-align:middle}
.wkg td.lvl{border:0;background:none;text-align:left;font:600 15pt/1 var(--serif);color:var(--clay)}
.wkg td.lvl span{display:block;font:700 6.6pt/1.2 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--sage);margin-top:3pt}
.wkg td.on{background:var(--forest);color:var(--stone);border-color:var(--forest);font-weight:600}
.wkg td.mid{background:var(--soft);border-color:var(--soft)}
.wkg td.r{color:#A39C8D}
.tst{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10pt}
.tst>div{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:10pt 12pt;display:flex;flex-direction:column}
.tst .n{font:600 20pt/1 var(--serif);color:var(--clay)}
.tst h3{margin:4pt 0 4pt;font-size:12.5pt}
.tst p{margin:0 0 6pt;font-size:9.3pt;line-height:1.4}
.tst .fx{margin-top:auto}
.pick{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10pt;margin-top:8pt}
.pick>div{border-top:3pt solid var(--forest);background:var(--soft);border-radius:0 0 8pt 8pt;padding:9pt 12pt}
.pick .L{font:600 24pt/1 var(--serif);color:var(--clay)}
.pick h3{margin:2pt 0 4pt;font-size:12pt}
.pick p{margin:0;font-size:9.3pt;line-height:1.4}
.pick .rd{margin-top:6pt;padding-top:5pt;border-top:0.6pt solid #CFC7B6;font-size:8.7pt;line-height:1.35;color:#4F4F4B}
.pick .rd b{display:block;font:700 6.8pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest);margin-bottom:2pt}
.sx{background:#fff;border:1pt solid var(--line);border-radius:9pt;padding:9pt 12pt;display:grid;grid-template-columns:1.12in 1fr;gap:12pt;margin-bottom:8pt}
.sx svg{width:1.12in;height:1.12in;background:var(--soft);border-radius:8pt}
.sx h3{margin:0 0 3pt;font-size:13.5pt}
.sx p{margin:0;font-size:9.6pt;line-height:1.4}
.sx .reps{font:600 8.8pt/1 var(--sans);color:var(--clay);float:right;margin-top:3pt}
.sx .ez{display:grid;grid-template-columns:1fr 1fr;gap:8pt;margin-top:5pt}
.sx .ez div{font-size:8.9pt;line-height:1.35;border-top:0.6pt solid var(--line);padding-top:4pt}
.sx .ez b{display:block;font:700 6.8pt/1.2 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:var(--sage);margin-bottom:2pt}
.eq{display:grid;grid-template-columns:1fr 1fr;gap:10pt 14pt}
.eq>div{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:10pt 13pt}
.eq .tg{font:700 7pt/1 var(--sans);letter-spacing:.11em;text-transform:uppercase;color:var(--clay);margin-bottom:4pt}
.eq h3{margin:0 0 4pt;font-size:13pt}
.eq p{margin:0 0 5pt;font-size:9.6pt;line-height:1.42}
.eq .m{font:600 11.5pt/1.3 var(--serif);color:var(--forest);background:var(--soft);border-radius:6pt;padding:6pt 9pt;margin:4pt 0 5pt}
.lad{display:grid;grid-template-columns:repeat(6,1fr);gap:0;margin:8pt 0 4pt;align-items:end}
.lad>div{display:flex;flex-direction:column;align-items:center}
.lad .bar{height:80pt;width:62%;display:flex;align-items:flex-end;border-bottom:1pt solid #CFC7B6}
.lad i{display:block;width:100%;background:var(--sage);border-radius:4pt 4pt 0 0}
.lad>div:last-child i{background:var(--clay)}
.lad b{font:600 11pt/1.2 var(--serif);color:var(--forest);margin-top:4pt}
.lad span{font:700 6.6pt/1.2 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--sage);text-align:center}
.tw{display:grid;grid-template-columns:1fr 1fr;gap:14pt}
.tw>div{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:10pt 13pt;display:flex;flex-direction:column}
.tw .top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5pt solid var(--forest);padding-bottom:4pt;margin-bottom:2pt}
.tw .top h3{margin:0;font-size:14pt}
.tw .top span{font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--clay)}
.tw .ck li{font-size:9.3pt;padding:3.6pt 0}
.cnt3{display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin:6pt 0 4pt;border-top:2pt solid var(--forest)}
.cnt3>div{padding:7pt 7pt 0;border-left:0.6pt solid var(--line);font-size:9pt;line-height:1.35}
.cnt3>div:first-child{border-left:0}
.cnt3 b{display:block;font:700 7pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--clay);margin-bottom:3pt}
.cp{display:grid;grid-template-columns:1.7in 0.95in 0.95in 1fr;gap:0 10pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;height:25pt;padding-bottom:3pt;font-size:9pt}
.cp.h{border-bottom:1.5pt solid var(--forest);height:auto;padding-bottom:5pt;font:700 7pt/1.2 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest)}
.cp .p{color:#A39C8D;font-size:8.4pt}
.tk2{margin-bottom:12pt}
.tk2 .wh{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2pt solid var(--forest);padding-bottom:4pt}
.tk2 .wh b{font:600 17pt/1 var(--serif);color:var(--forest)}
.tk2 .wh span{font:600 7.6pt/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:#8B8577}
.tk2 .pl{display:grid;grid-template-columns:1fr 1fr;gap:0 18pt}
.tk2 .fx{height:24pt}
.tr7{width:100%;border-collapse:collapse;margin:3pt 0 0;font-size:8.6pt}
.tr7 th{padding:4pt 4pt;font-size:6.6pt;letter-spacing:.07em}
.tr7 td{height:25pt;vertical-align:middle;border-bottom:0.6pt solid #CFC7B6;border-right:0.6pt solid var(--line);padding:0 4pt}
.tr7 td:last-child{border-right:0}
.tr7 td.d{font:700 7.2pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest);width:0.42in}
.tk2 .ft{display:flex;align-items:center;gap:12pt;margin-top:6pt}
.tk2 .ft .lab{margin:0}
.tk2 .opts{margin:0}
.sum{display:grid;grid-template-columns:1fr 1fr;gap:0 22pt}
html.bw .lv tr.ez td,html.bw .lv tr.ts td{background:#fff}
html.bw .lv tr.gw td{background:#fff;color:#222;border-top:1.4pt solid #222;border-bottom:1.4pt solid #222}
html.bw .lv tr.gw td span{color:#444}
html.bw .lvh>div,html.bw .pick>div{background:#fff;border:0.8pt solid #999}
html.bw .key .a::before,html.bw .key .b::before{background:#fff;border:0.8pt solid #999}
html.bw .wkg td.on{background:#fff;color:#222;border:1.6pt solid #222}
html.bw .wkg td.mid{background:#fff;border-color:#999}
html.bw .dt4>div,html.bw .tst>div,html.bw .sx,html.bw .eq>div,html.bw .tw>div{background:#fff}
html.bw .sx svg,html.bw .eq .m{background:#fff}
html.bw .lad i{background:#999}
</style>"""

pages = []
def page(body, n, cls="fill"):
    folio = f'<div class="folio"><span>{T}</span><span>{n}</span></div>' if n else ""
    pages.append(f'<section class="page {cls}">{body}{folio}</section>')
def head(kicker, title, right):
    return f'<div class="ph"><div><div class="kicker" style="margin-bottom:5pt">{kicker}</div><h2>{title}</h2></div><div class="r">{right}</div></div>'
def fx(label, unit=""):
    return f'<div class="fx">{label}{f"<span class=u>{unit}</span>" if unit else ""}</div>'
MI = "<b></b>mi / <b></b>km"; FT = "<b></b>ft / <b></b>m"; LB = "<b></b>lb / <b></b>kg"

# ---------------- 1 cover
pages.append('''<section class="page cover photo fill"><div class="cphoto"></div><div class="cshade"></div><div class="brand" style="position:relative">HikeSupply Co.</div>
<div class="art bwart"><svg width="440" height="280" viewBox="0 0 440 280" fill="none" stroke="#2C3B2E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M10 270 L130 120 L185 175 L270 50 L430 270"/><path d="M245 86 L270 50 L292 82 L280 78 L270 90 L258 80Z"/>
<path d="M40 268 C90 250 120 236 150 214 C178 192 200 196 222 160 C238 132 252 110 266 64" stroke-dasharray="2 9"/>
<path d="M266 64 V30 L292 38 L266 46"/><circle cx="380" cy="60" r="18"/></svg></div>
<div style="position:relative"><h1>Big Hike Training Plan</h1><p class="sub" style="max-width:6.3in">Twelve weeks from where you are now to your summit day: three starting levels, a plan for flat towns, strength at home, pack weight steps, two test hikes and a summit day plan.</p>
<div class="meta" style="margin-top:22pt"><span>26 printable pages</span><span>3 starting levels</span><span>Miles and kilometres</span></div></div></section>''')

# ---------------- 2 start here
page(f'''<div class="kicker">Start here</div><h2>Twelve weeks to one big day</h2>
<p class="lead">You picked a hike that scares you a little: a Colorado 14er, a long canyon day, your first 15 miles. This plan gets your legs, lungs and pack ready for it, one week at a time.</p>
<div class="steps2">
<div><div class="n">1</div><div><h3>Name your goal</h3><p>Write the hike, its distance, climb and date on page 3. A clear goal is what you train for.</p></div></div>
<div><div class="n">2</div><div><h3>Find your level</h3><p>Three easy self-tests on page 4 tell you whether to start on plan A, B or C.</p></div></div>
<div><div class="n">3</div><div><h3>Follow your weeks</h3><p>Your level page (6, 7 or 8) gives the long hike, climbing and pack weight for each week. No hills where you live? Page 9.</p></div></div>
<div><div class="n">4</div><div><h3>Log it and test it</h3><p>Track every session on pages 18 to 23. Two test hikes (page 15) show you what to fix before the real day.</p></div></div></div>
<div class="cols" style="margin-top:12pt">
<div class="box" style="margin:0"><h3 style="margin-top:0">When to start</h3><p style="margin:0">Count back 12 weeks from your hike date and start that Monday. Fewer weeks left? Pick a smaller goal this year, or start at the week of your level that matches what you can already do comfortably. Never skip ahead to catch up.</p></div>
<div class="box" style="margin:0"><h3 style="margin-top:0">Print tips</h3><p style="margin:0">Print on US Letter or A4 at 100% (or &ldquo;fit to page&rdquo;). The printer-friendly files use much less ink. Print extra tracker pages if you repeat weeks.</p></div></div>
<div class="warn"><b>Check with your doctor first,</b> especially if you have a heart, lung, joint or blood pressure condition, are pregnant, have not been active for a while, or your goal is at high altitude. The free PAR-Q+ questionnaire (eparmedx.com) is a quick way to check whether you should ask before starting. Stop and get help if you feel chest pain, faintness or unusual shortness of breath.</div>
<div class="g2" style="margin-top:2pt">{fx("This plan belongs to")}{fx("Week 1 starts on")}</div>
<div class="lab" style="margin-top:12pt">Why this hike matters to me</div><div class="notes"></div>''', 2)

# ---------------- 3 goal hike
page(f'''{head("Your goal", "Pick your goal hike", "Know the numbers<br>you are training for")}
<div class="ann"><div class="tt">My goal hike<span>Fill in from the official trail page</span></div>
<div class="g2">{fx("Trail and route")}{fx("Park or area")}
{fx("Date (and backup date)")}{fx("Route type: loop / out and back")}
{fx("Distance round trip", MI)}{fx("Total climb (gain)", FT)}
{fx("Highest point", FT)}{fx("Permit, parking or timed entry")}
{fx("Hardest part of the route")}{fx("Who is coming")}</div></div>
<h3>How long will it take?</h3>
<p style="font-size:10pt;margin:0 0 4pt">A common rule of thumb (Naismith&rsquo;s rule) gives a moving time for fit hikers: <b>1 hour for every 3 miles (5 km), plus 1 hour for every 2,000 ft (600 m) of climbing.</b> Add your breaks, and add more if you are slower, carry a heavy pack, or hike above about 8,000 ft (2,500 m), where most people slow down.</p>
<div class="g3">{fx("Miles &divide; 3 (or km &divide; 5)", "<b></b>h")}{fx("Feet &divide; 2,000 (or m &divide; 600)", "<b></b>h")}{fx("Breaks and extra", "<b></b>h")}</div>
<div class="g2" style="margin-top:2pt">{fx("My estimate, car to car", "<b></b>h")}{fx("Daylight on that date: sunrise / sunset")}</div>
<div class="box forest" style="margin-top:12pt"><h3>Your long hike at week 10 is your yardstick</h3><p style="margin:0">By week 10 your test hike should cover roughly two thirds to three quarters of your goal&rsquo;s distance and climb. If your goal is much bigger than the &ldquo;ready for&rdquo; line on your level page, choose a smaller goal this season or add two extra weeks (repeat weeks 9 and 10).</p></div>
<div class="lab" style="margin-top:6pt">Notes from the trail page, rangers and trip reports</div><div class="notes"></div>''', 3)

# ---------------- 4 self tests
page(f'''{head("Where you are now", "Three self-tests", "Do them in week 0,<br>on three different days")}
<p style="font-size:10pt;margin:0 0 8pt">Go at a pace where you can still talk in short sentences. These are not races; they only show where to start. Stop any test if you feel pain, dizziness or chest discomfort.</p>
<div class="tst">
<div><div class="n">1</div><h3>The 1-hour walk</h3><p>Walk briskly for 60 minutes on paths or easy trail, in the shoes you will hike in.</p><div class="opts" style="margin:0 0 6pt"><span>Easy</span><span>Hard work</span><span>Could not finish</span></div>{fx("Distance", MI)}</div>
<div><div class="n">2</div><h3>The stair test</h3><p>Climb stairs or a steady hill for 10 minutes without stopping; walk down slowly. One floor is about 10 ft (3 m).</p><div class="opts" style="margin:0 0 6pt"><span>Steady</span><span>Needed stops</span><span>Could not finish</span></div>{fx("Climb", FT)}</div>
<div><div class="n">3</div><h3>The loaded walk</h3><p>Walk 30 minutes with a daypack of about 10 lb (4.5 kg), with some hills or stairs if you have them.</p><div class="opts" style="margin:0 0 6pt"><span>Felt fine</span><span>Sore after</span><span>Too heavy</span></div>{fx("How my back and feet felt")}</div></div>
<div class="pick">
<div><div class="L">A</div><h3>Building up</h3><p>Any test was hard work or not finished, or you have not hiked more than an hour or two in recent months.</p><div class="rd"><b>Week 1 long hike</b>1 hour, about 2.5 mi (4 km)</div></div>
<div><div class="L">B</div><h3>Regular hiker</h3><p>All three felt fine, and in the last two months you have done a 2 to 3 hour hike with some climbing.</p><div class="rd"><b>Week 1 long hike</b>2 hours, about 4 mi (6.5 km), 800 ft (240 m)</div></div>
<div><div class="L">C</div><h3>Strong hiker</h3><p>All three were easy, and you already hike 3 hours or more with 1,500 ft (450 m) of climbing most months.</p><div class="rd"><b>Week 1 long hike</b>3 hours, about 6 mi (10 km), 1,500 ft (450 m)</div></div></div>
<div class="box" style="margin-top:10pt"><h3 style="margin-top:0">Between two levels?</h3><p style="margin:0">Start on the easier one. Moving up a level after the week 6 test hike is easy; recovering from doing too much too soon is not.</p></div>
<div class="g2">{fx("My level")}{fx("Date of the tests")}</div>
<div class="lab" style="margin-top:12pt">What the tests told me (weak spots, sore spots, shoes, pack)</div><div class="notes"></div>''', 4)

# ---------------- 5 how the plan works
WK = [("A", "4 days", ["Rest", "Strength", "Hill or stairs", "Strength", "Rest", "Long hike", "Easy walk or rest"]),
      ("B", "5 days", ["Rest", "Strength", "Hill or stairs", "Easy walk 40 min", "Strength", "Long hike", "Rest"]),
      ("C", "5 to 6 days", ["Rest", "Strength", "Hill or stairs", "Easy walk 45 to 60 min", "Strength", "Long hike", "Easy walk or rest"])]
def cell(s):
    c = "on" if s == "Long hike" else ("mid" if s.startswith(("Strength", "Hill")) else ("r" if s == "Rest" else ""))
    return f'<td class="{c}">{s}</td>'
wkg = '<table class="wkg"><colgroup><col style="width:0.62in">' + "<col>" * 7 + '</colgroup><tr><th>Level</th>' + "".join(f"<th>{d}</th>" for d in ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) + "</tr>"
wkg += "".join(f'<tr><td class="lvl">{l}<span>{n}</span></td>{"".join(cell(s) for s in days)}</tr>' for l, n, days in WK) + "</table>"
page(f'''{head("How it works", "Four kinds of training days", "Move days around,<br>keep the order")}
<div class="dt4">
<div><div class="tg">Once a week</div><h3>The long hike</h3><p>The heart of the plan. It grows a little most weeks, on real trail where you can, with the pack weight on your level page. Hold a pace you could keep all day.</p></div>
<div><div class="tg">Once a week</div><h3>Hill or stair day</h3><p>Steady climbing for the minutes on your level page: a hill, stairs or an incline treadmill. Walk down slowly; going down trains your legs for the descent.</p></div>
<div><div class="tg">Twice a week</div><h3>Strength at home</h3><p>Eight moves on pages 10 and 11, about 25 to 35 minutes. Strong legs, hips and middle climb better and keep your knees happier on the way down.</p></div>
<div><div class="tg">As listed</div><h3>Easy days and rest</h3><p>Easy walks keep you moving without adding strain. Rest days are where you actually get fitter. Keep at least one full rest day a week.</p></div></div>
<h3 style="margin-top:12pt">A typical week</h3>
{wkg}
<div class="cols" style="margin-top:8pt">
<div><h3 style="margin-top:2pt">Easier weeks</h3><p style="font-size:10pt">Weeks 4 and 8 are shorter on purpose so your body can catch up. Keep them easy even if you feel great.</p></div>
<div><h3 style="margin-top:2pt">Listen to your body</h3><p style="font-size:10pt">Normal muscle soreness fades in a day or two. Sharp pain, joint pain, swelling or a limp means stop and rest; see a doctor or physical therapist if it does not clearly improve within a few days.</p></div></div>
<div class="box" style="margin-top:2pt"><h3 style="margin-top:0">Missed days?</h3><p style="margin:0">Missed one session: just carry on. Missed a week or were ill: repeat the last week you finished before moving on. Never double up to catch up.</p></div>''', 5)

# ---------------- 6-8 level tables
def km(mi): return f"{mi * 1.609:.0f}" if mi * 1.609 >= 9.5 else f"{mi * 1.609:.1f}".replace(".0", "")
def m(ft): return f"{round(ft * 0.3048 / 10) * 10:,}"
def kg(lb): return f"{lb * 0.4536:.1f}".replace(".0", "") if isinstance(lb, (int, float)) else lb
LV = {
"A": ("Building up", "1 hour walks are still work, or you have not hiked much lately.",
      "Goal hikes up to about 9 to 10 mi (15 km) with 2,500 to 3,000 ft (750 to 900 m) of climbing.",
      [("Start", "Learn the moves", "1 h", 2.5, 300, "10 min", 5),
       ("Build", "", "1 h 15", 3, 400, "12 min", 5),
       ("Build", "Add a little pack weight", "1 h 30", 3.5, 600, "15 min", 8),
       ("Easier", "Recover and absorb", "1 h", 3, 400, "10 min", 8),
       ("Build", "", "1 h 45", 4, 800, "18 min", 10),
       ("Test hike 1", "Page 15", "2 h 30", 5, 1200, "12 min easy", 10),
       ("Build", "", "2 h 30", 5.5, 1300, "20 min", 12),
       ("Easier", "Recover and absorb", "1 h 45", 4, 900, "15 min", 12),
       ("Peak", "Biggest training week", "3 h", 6.5, 1700, "25 min", 14),
       ("Test hike 2", "Full dress rehearsal", "4 h", 8, 2200, "12 min easy", "Big-day pack"),
       ("Last long", "Shorter, still steady", "3 h", 6, 1500, "20 min", "Big-day pack")]),
"B": ("Regular hiker", "You already do 2 to 3 hour hikes with some climbing.",
      "Goal hikes of about 12 to 14 mi (19 to 23 km) or 3,500 to 4,500 ft (1,050 to 1,350 m) of climbing, like many standard Colorado 14er routes.",
      [("Start", "Learn the moves", "2 h", 4, 800, "15 min", 8),
       ("Build", "", "2 h 15", 4.5, 1000, "18 min", 10),
       ("Build", "", "2 h 30", 5, 1200, "20 min", 12),
       ("Easier", "Recover and absorb", "1 h 45", 4, 800, "15 min", 12),
       ("Build", "", "3 h", 6.5, 1600, "25 min", 14),
       ("Test hike 1", "Page 15", "4 h", 8, 2200, "15 min easy", 14),
       ("Build", "", "3 h 30", 7.5, 2200, "30 min", 16),
       ("Easier", "Recover and absorb", "2 h 30", 5, 1300, "20 min", 16),
       ("Peak", "Biggest training week", "4 h 30", 9.5, 3000, "35 min", 18),
       ("Test hike 2", "Full dress rehearsal", "6 h", 11, 3500, "15 min easy", "Big-day pack"),
       ("Last long", "Shorter, still steady", "4 h", 8, 2200, "25 min", "Big-day pack")]),
"C": ("Strong hiker", "You already hike 3 hours or more with real climbing most months.",
      "Goal hikes of 15 to 20 mi (24 to 32 km) or 5,000 ft (1,500 m) and more of climbing: long canyon days and big summits.",
      [("Start", "Learn the moves", "3 h", 6, 1500, "25 min", 12),
       ("Build", "", "3 h 30", 7, 1800, "30 min", 14),
       ("Build", "", "4 h", 8, 2200, "35 min", 16),
       ("Easier", "Recover and absorb", "3 h", 6, 1500, "25 min", 16),
       ("Build", "", "4 h 30", 9.5, 2800, "40 min", 18),
       ("Test hike 1", "Page 15", "6 h", 12, 3500, "20 min easy", 18),
       ("Build", "", "5 h", 11, 3500, "45 min", 20),
       ("Easier", "Recover and absorb", "3 h 30", 7, 2000, "30 min", 20),
       ("Peak", "Biggest training week", "6 h", 13, 4200, "45 min", 20),
       ("Test hike 2", "Full dress rehearsal", "7 to 8 h", 15, 5000, "20 min easy", "Big-day pack"),
       ("Last long", "Shorter, still steady", "4 h 30", 9, 2800, "30 min", "Big-day pack")]),
}
for pn, L in zip((6, 7, 8), "ABC"):
    name, who, ready, weeks = LV[L]
    rows = ""
    for i, (focus, sub, t, mi, ft, hill, lb) in enumerate(weeks, 1):
        cls = "ez" if focus == "Easier" else ("ts" if focus.startswith("Test") else "")
        pk = f'{lb} lb<span>{kg(lb)} kg</span>' if isinstance(lb, (int, float)) else f'{lb}<span>everything you will carry</span>'
        rows += (f'<tr class="{cls}"><td class="w">{i}</td><td class="f">{focus}{f"<span>{sub}</span>" if sub else ""}</td>'
                 f'<td class="u">{t}<span>{mi} mi / {km(mi)} km</span></td><td class="u">{ft:,} ft<span>{m(ft)} m</span></td>'
                 f'<td>{hill}</td><td class="u">{pk}</td><td class="k"><i></i></td></tr>')
    rows += ('<tr class="gw"><td class="w">12</td><td class="f">Taper and go<span>Page 16</span></td>'
             '<td colspan="4">Short easy sessions early in the week, rest, then <b>your goal hike</b>.</td><td class="k"><i></i></td></tr>')
    page(f'''{head(f"Plan {L}", f"Level {L}: {name}", "Your 12 weeks,<br>week by week")}
<div class="lvh"><div><b>Start here if</b>{who}</div><div><b>Ready for</b>{ready}</div></div>
<table class="lv"><colgroup><col style="width:0.42in"><col style="width:1.55in"><col style="width:1.3in"><col style="width:0.95in"><col style="width:1.05in"><col><col style="width:0.3in"></colgroup><tr><th>Wk</th><th>Focus</th><th>Long hike</th><th>Climb on<br>long hike</th><th>Hill or<br>stair day</th><th>Pack<br>weight</th><th></th></tr>{rows}</table>
<div class="key"><span class="a">Easier week</span><span class="b">Test hike</span><span class="c">Goal week</span></div>
<p class="small" style="margin-top:6pt">Times are a guide for the whole hike, breaks included. Distance and climb matter more than the clock: if your trail is slower, keep the distance and climb and let the time run longer. Strength days follow page 11. If a week felt too hard, repeat it before moving on.</p>
<div class="lab" style="margin-top:4pt">My changes to this plan</div><div class="notes"></div>''', pn)

# ---------------- 9 no hills
page(f'''{head("Flat town?", "No hills nearby", "Same climb,<br>different places")}
<p style="font-size:10.2pt;margin:0 0 8pt">You can train for a mountain from a flat town. What matters is the total climb, so turn the &ldquo;climb&rdquo; on your level page into stairs, incline or repeats with these simple sums.</p>
<div class="eq">
<div><div class="tg">Stairs</div><h3>Floors to feet</h3><p>One floor of a building is roughly 10 ft (3 m) of climb. Office stairs, a parking garage or stadium steps all work; ask before you use private ones.</p><div class="m">1,000 ft (300 m) &asymp; 100 floors</div><p class="small" style="margin:0">Walk down slowly, or take the elevator down on hard days to spare your knees early in the plan.</p></div>
<div><div class="tg">Treadmill</div><h3>Incline to climb</h3><p>Climb = distance &times; incline. Walk at a pace you can talk at and hold the rails only lightly, if at all.</p><div class="m">1 mi at 10% &asymp; 528 ft (161 m)<br>1 mi at 15% &asymp; 792 ft (241 m)<br>1 km at 10% &asymp; 100 m</div><p class="small" style="margin:0">Most treadmills cannot go downhill, so add stairs down once a week.</p></div>
<div><div class="tg">Hill repeats</div><h3>One small hill, many times</h3><p>A short steep hill, a levee, a bridge or a landfill park: walk up steadily, walk down slowly, repeat. Map apps and hiking apps show the height.</p><div class="m">75 ft hill &times; 10 repeats = 750 ft (230 m)</div></div>
<div><div class="tg">Step-ups</div><h3>A step at home</h3><p>A sturdy step or bench with your pack on. Change the leading leg every minute. Good for bad-weather days.</p><div class="m">12 in (30 cm) step &times; 100 step-ups = 100 ft (30 m)</div></div></div>
<h3 style="margin-top:12pt">My flat-town climb calculator</h3>
<div class="g2">{fx("My hill, stairs or ramp")}{fx("Height of one climb", FT)}
{fx("Climb this week (level page)", FT)}{fx("Repeats needed (climb &divide; height)")}</div>
<div class="box forest" style="margin-top:12pt"><h3>Still get on real trail</h3><p style="margin:0">Uneven ground, rocks and roots train your ankles in ways stairs cannot. Try to do the two test hikes (weeks 6 and 10) on real trail with real climbing, even if it means a drive.</p></div>
<div class="lab" style="margin-top:4pt">My training spots: stairs, hills, trails within an hour</div><div class="notes"></div>''', 9)

# ---------------- 10-11 strength
def sx(key, name, reps, how, easy, hard):
    return f'<div class="sx">{SV[key]}<div><span class="reps">{reps}</span><h3>{name}</h3><p>{how}</p><div class="ez"><div><b>Easier</b>{easy}</div><div><b>Harder</b>{hard}</div></div></div></div>'
page(f'''{head("Strength at home", "Eight moves for big climbs, part 1", "Twice a week,<br>25 to 35 minutes")}
<p style="font-size:10pt;margin:0 0 8pt">Warm up first with 5 minutes of easy walking or marching. Do all eight moves in a row, then rest 1 to 2 minutes: that is one round. Page 11 says how many rounds each week. Move slowly and with control.</p>
{sx("stepup", "Step-ups", "8 to 12 each leg", "A sturdy step or stair, about 8 to 16 in (20 to 40 cm) high. Whole foot on the step, press through the heel and stand tall, then step down slowly. Finish one leg, then switch.", "A lower step; hold a rail.", "A higher step, or wear your loaded pack.")}
{sx("stepdown", "Slow step-downs", "6 to 10 each leg", "Stand on the step on one leg. Bend that knee and lower the other heel slowly toward the floor for a count of three, then stand back up. Trains the brakes you use on every descent.", "A low step, and only part of the way.", "A higher step, or hold a light weight.")}
{sx("lunge", "Split squats", "8 to 12 each leg", "One foot forward, one back, both feet staying put. Bend both knees until the back knee is a few inches above the floor, then push up. Keep the front knee in line with your toes.", "Hold a chair; go only part way down.", "Back foot on a low step, or wear your pack.")}
{sx("squat", "Squat to chair", "10 to 15", "Feet hip-width apart in front of a sturdy chair. Push your hips back and bend your knees until you touch the seat lightly, then stand. Chest up, knees over toes.", "A cushion on the seat; help with your hands.", "Lower for a slow count of three, or hold a water jug.")}
<div class="box forest" style="margin-top:4pt"><h3>Cool down after every session</h3><p style="margin:0">Walk easily for a few minutes, then stretch your calves, the front and back of your thighs and your hips gently, about 20 to 30 seconds each side. No bouncing, no pain.</p></div>''', 10)
SETS = [("1 to 3", "2 rounds", "10 reps, learn the form"), ("4", "1 to 2 rounds", "easy, form only"), ("5 to 7", "2 to 3 rounds", "12 reps"),
        ("8", "2 rounds", "easy"), ("9 to 11", "3 rounds", "12 reps, harder versions that feel good"), ("12", "1 round", "light, early in the week only")]
page(f'''{head("Strength at home", "Eight moves for big climbs, part 2", "Form beats speed")}
{sx("calfraise", "Calf raises", "12 to 20", "Hold a counter. Rise onto the balls of your feet as high as you can, pause, then lower slowly. Strong calves help on long climbs and keep ankles steady.", "Smaller lifts, both hands on the counter.", "One leg at a time, or heels dropping off a stair edge.")}
{sx("bridge", "Glute bridge", "10 to 15", "On your back, knees bent, feet flat. Squeeze your seat and lift your hips until shoulders, hips and knees are in a line. Hold two seconds, lower slowly.", "A smaller lift; rest between reps.", "Hold five seconds, or lift on one leg.")}
{sx("plank", "Forearm plank", "20 to 45 sec", "Elbows under shoulders, legs straight, a straight line from head to heels. Breathe normally. A strong middle carries a pack better.", "Knees down, or hands on a counter.", "Hold longer, or lift one foot at a time.")}
{sx("carry", "Suitcase carry", "30 to 60 sec each side", "Hold a heavy bag, jug or kettlebell in one hand and walk tall without leaning. Switch hands. Trains your middle and grip for a loaded pack.", "A lighter bag, shorter walks.", "A heavier bag, or walk up and down stairs.")}
<table style="margin:4pt 0 0"><tr><th>Weeks</th><th>Rounds</th><th>How</th></tr>{"".join(f"<tr><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>" for a, b, c in SETS)}</table>
<p class="small" style="margin:4pt 0 0">If a move hurts a joint, use the easier version or skip it that day. Pain that keeps coming back: ask a doctor or physical therapist.</p>''', 11)

# ---------------- 12 pack weight
LAD = [(5, "Start"), (8, "Step 2"), (10, "Step 3"), (12, "Step 4"), (14, "Step 5"), (18, "Big day")]
lad = "".join(f'<div><div class="bar"><i style="height:{lb * 4.2}pt"></i></div><b>{lb} lb</b><span>{kg(lb)} kg<br>{t}</span></div>' for lb, t in LAD)
page(f'''{head("Pack weight", "Add weight in small steps", "Start light,<br>end at the real thing")}
<p class="lead">Your legs, hips and shoulders need time to get used to a pack. Add about 2 to 3 lb (1 kg) at a time, only when the last weight felt easy, and stop at what your big day really needs.</p>
<div class="lad">{lad}</div>
<p class="small" style="margin:0 0 6pt;text-align:center">An example ladder only. Your level page gives your own steps; never train heavier than your big-day pack.</p>
<div class="cols">
<div><h3>Easy ways to add weight</h3><ul class="ck"><li>Water bottles: 1 litre weighs about 2.2 lb (1 kg), and you can pour it out at the top to spare your knees on the way down</li><li>Bags of rice or sand in a stuff sack, high and close to your back</li><li>The real gear you will carry on the day, as soon as you have it</li></ul></div>
<div><h3>Fit it right</h3><ul class="ck"><li>Hip belt on your hip bones, carrying most of the weight</li><li>Shoulder straps snug, not digging in</li><li>Heavy items close to your back, between your shoulder blades</li><li>Hot spots on hips or shoulders: adjust now, not on the big day</li></ul></div></div>
<h3>Weigh my big-day pack</h3>
<p style="font-size:9.8pt;margin:0 0 2pt">Stand on a bathroom scale with and without the full pack, food and water in it. The difference is your pack weight.</p>
<div class="g3">{fx("Me + pack", LB)}{fx("Me", LB)}{fx("Pack", LB)}</div>
<div class="lab" style="margin-top:12pt">Heavy things I could leave or swap</div><div class="notes"></div>''', 12)

# ---------------- 13 altitude
page(f'''{head("Altitude", "Altitude basics for high goals", "Above about<br>8,000 ft / 2,500 m")}
<p style="font-size:10.2pt;margin:0 0 6pt">Many big goals, like Colorado&rsquo;s 14ers, top out where the air holds much less oxygen. Altitude illness can affect anyone above about 8,000 ft (2,500 m), and being fit does not protect you. This page sums up the advice of the CDC; read their page and ask your doctor if your goal is high.</p>
<div class="sig">
<div><h3>Mild: acute mountain sickness</h3><p style="margin:0 0 3pt;font-size:9.6pt">A headache plus one or more of:</p><ul><li>Tiredness or weakness</li><li>Nausea or poor appetite</li><li>Dizziness</li><li>Poor sleep</li></ul></div>
<div><h3>What to do</h3><ul><li>Slow down and rest; drink and eat</li><li>Do not go higher until it is gone</li><li>If it gets worse, go down</li><li>Going down even 1,000 ft (300 m) or more often helps</li></ul></div>
<div><h3>Danger signs: go down now</h3><ul><li>Confusion, odd behaviour</li><li>Stumbling, loss of balance</li><li>Breathless even at rest, cough, chest tightness</li><li>Very drowsy or hard to wake</li></ul></div></div>
<div class="warn" style="margin-top:12pt"><b>Danger signs are an emergency.</b> Get the person down right away with someone staying beside them, and call 911 (US and Canada) or the park. Never let them go down alone.</div>
<div class="cols" style="margin-top:4pt">
<div><h3>Before the hike</h3><ul class="ck"><li>Coming from low elevation? A night or two at a moderate elevation first can help your body start to adjust</li><li>Had altitude illness before? Ask your doctor about it before the trip</li><li>Skip alcohol the first couple of days up high</li></ul></div>
<div><h3>On the day</h3><ul class="ck"><li>Go slower than at home; a steady pace beats rests every few minutes</li><li>Drink and snack regularly, even if you are not hungry</li><li>Sun and wind are stronger: sunscreen, sunglasses, a warm layer</li><li>Your turnaround time still applies (page 17)</li></ul></div></div>
<div class="lab" style="margin-top:6pt">My notes: where I will sleep the nights before, how high the goal goes</div><div class="notes"></div>''', 13)

# ---------------- 14 fuel and water
page(f'''{head("Fuel", "Food and water on long days", "Practise on every<br>long hike")}
<p class="lead">Long training hikes are where you find out what your body likes. On the big day, eat and drink only things you have tried.</p>
<div class="two">
<div><div class="tag">Water</div><h3>Drink little and often</h3><p>A common starting point is about half a litre (17 oz) per hour in mild weather, and more in heat, wind and at altitude. On each long hike note how much you drank and whether you finished thirsty, then adjust. Know where you can refill, and carry a way to treat water.</p></div>
<div><div class="tag">Food</div><h3>A small snack every hour</h3><p>On hikes longer than about 90 minutes, eat a little every 45 to 60 minutes rather than one big lunch. Mix easy carbs (dried fruit, bars, crackers, sandwiches) with something salty. Cold, heat and altitude can kill your appetite, so pack foods you enjoy.</p></div>
<div><div class="tag">Balance</div><h3>Water and salt together</h3><p>Drinking lots of plain water while eating little can also be dangerous on long, hot days. Rangers at the Grand Canyon advise eating salty snacks along with your water. On hot hikes, an electrolyte drink mix you have tested helps.</p></div>
<div><div class="tag">Big day</div><h3>No surprises</h3><p>Same breakfast as on your test hikes, at the same time before starting. Pack a little more food than you think you need. Keep a snack in a hip-belt pocket so you do not have to stop to dig.</p></div></div>
<div class="g2" style="margin-top:10pt">{fx("Breakfast that works")}{fx("Water per hour", "<b></b>oz / <b></b>L")}
{fx("Snacks that work")}{fx("Water at the start", "<b></b>oz / <b></b>L")}
{fx("Snacks that did not work")}{fx("Where I can refill on the route")}</div>
<div class="lab" style="margin-top:12pt">Food and water notes from my long hikes</div><div class="notes"></div>''', 14)

# ---------------- 15 test hikes
T1 = ["Same shoes and socks as the big day", "Pack at the weight on your level page", "Note your pace on climbs and descents", "Eat and drink on your schedule", "Any hot spots on feet, hips, shoulders?", "How did your legs feel the next day?"]
T2 = ["Everything you will carry, packed as on the day", "Start at the same time of day as your goal hike", "Practise your turnaround time rule", "Your full big-day food and water", "Layers on and off at the right time", "Poles, headlamp, map: use each once"]
def ck(items): return '<ul class="ck">' + "".join(f"<li>{x}</li>" for x in items) + "</ul>"
page(f'''{head("Test hikes", "Two test hikes", "Week 6 and week 10")}
<p style="font-size:10.2pt;margin:0 0 8pt">Each test hike is a long hike with a job: find what to fix while there is still time. Do it on real trail, with as much climbing as you can find.</p>
<div class="tw">
<div><div class="top"><h3>Test hike 1</h3><span>Week 6</span></div>{ck(T1)}
<div style="margin-top:6pt">{fx("Date and trail")}{fx("Distance", MI)}{fx("Climb", FT)}</div>
<div class="lab">What I will change</div><div class="wl"></div><div class="wl"></div><div class="wl"></div>
<div class="lab">Move level?</div><div class="opts" style="margin:0"><span>Stay</span><span>Step up a level</span><span>Repeat a week</span></div></div>
<div><div class="top"><h3>Test hike 2</h3><span>Week 10</span></div>{ck(T2)}
<div style="margin-top:6pt">{fx("Date and trail")}{fx("Distance", MI)}{fx("Climb", FT)}</div>
<div class="lab">What I will change</div><div class="wl"></div><div class="wl"></div><div class="wl"></div>
<div class="lab">Ready for the goal?</div><div class="opts" style="margin:0"><span>Yes</span><span>Smaller goal</span><span>Two more weeks</span></div></div></div>
<div class="box" style="margin-top:12pt"><h3 style="margin-top:0">How to read the result</h3><p style="margin:0">If you finished tired but steady and felt fine the next day, you are on track. If you struggled on the climbs, add hill-day minutes. If your legs fell apart on the way down, add slow step-downs and stairs down. If the next day was hard, keep the next week easier.</p></div>
<div class="lab" style="margin-top:4pt">More notes from the test hikes</div><div class="notes"></div>''', 15)

# ---------------- 16 taper
page(f'''{head("Week 12", "Taper week and the night before", "Rest is training too")}
<p class="lead">You cannot get much fitter in the last week, but you can get tired. The taper keeps your legs moving while they recover, so you start your big day fresh.</p>
<div class="cnt3">
<div><b>6 to 7 days before</b>Your last real session: hill or stair day at about half the usual minutes.</div>
<div><b>4 to 5 days before</b>Last strength session: one light round. Nothing new.</div>
<div><b>2 to 3 days before</b>Easy walks of 20 to 30 minutes. Check the forecast every day.</div>
<div><b>1 day before</b>Rest or a short stroll. Travel, pack, eat well, sleep early.</div>
<div><b>Goal day</b>Early start, your pace, your turnaround time.</div></div>
<div class="cols" style="margin-top:10pt">
<div><h3>The night before</h3><ul class="ck"><li>Pack using the shakedown list on page 24</li><li>Water filled, snacks in the hip-belt pocket</li><li>Clothes, breakfast and car keys laid out</li><li>Phone, headlamp and power bank charged</li><li>Offline map downloaded, route checked</li><li>Trip plan sent to your contact (page 17)</li><li>Alarm set with time to eat before you go</li></ul></div>
<div><h3>Check one last time</h3><ul class="ck"><li>Forecast for the summit or high point, not the town</li><li>Trail alerts and closures on the official page</li><li>Permit, parking or timed-entry reservation</li><li>Sunrise and sunset</li><li>Road and trailhead conditions</li><li>How you feel: if you are ill, choose another day</li></ul></div></div>
<div class="g2" style="margin-top:6pt">{fx("Alarm")}{fx("Leave home / camp at")}</div>
<div class="lab" style="margin-top:12pt">Nerves and notes</div><div class="notes"></div>''', 16)

# ---------------- 17 summit day plan
cps = ['<div class="cp h"><span>Checkpoint</span><span>Planned time</span><span>Actual</span><span>Notes</span></div>']
for cpn in ["Trailhead", "", "", "Summit or turn point", "", "Back at the car"]:
    cps.append(f'<div class="cp"><span class="p">{cpn}</span><span></span><span></span><span></span></div>')
page(f'''{head("Summit day", "Summit day plan", "Leave a copy<br>with someone")}
<div class="g2">{fx("Goal hike")}{fx("Date")}{fx("Start time")}{fx("Turnaround time", "<b></b>")}</div>
<div class="box forest" style="margin-top:10pt"><h3>The turnaround rule</h3><p style="margin:0">Set your turnaround time before you start, from your pace on the test hikes and the daylight. When it comes, you turn back wherever you are, summit or not. The mountain will be there next time. In the Rockies in summer, thunderstorms often build by early afternoon: plan to be off summits and open ridges early, and turn back sooner if clouds tower up or you hear thunder.</p></div>
<h3>Checkpoints</h3>
{"".join(cps)}
<h3 style="margin-top:12pt">Trip plan for my contact</h3>
<div class="g2">{fx("Hikers and phone numbers")}{fx("Car and licence plate")}
{fx("Trailhead and route")}{fx("Back at the car by")}</div>
<p style="font-size:9.8pt;margin:8pt 0 0">If you have not heard from me by ____________ (time), call 911 or the park at ______________________ and give them this page.</p>
<p class="small" style="margin:6pt 0 0">Phone signal is patchy in the mountains. Do not count on calling for help; consider a satellite messenger for remote goals.</p>
<div class="lab" style="margin-top:8pt">Weather check: forecast for the high point, wind, storms</div><div class="notes"></div>''', 17)

# ---------------- 18-23 trackers
def tk(n):
    rows = "".join(f'<tr><td class="d">{d}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>' for d in ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
    return f'''<div class="tk2"><div class="wh"><b>Week {n}</b><span>Dates ______________________</span></div>
<div class="pl">{fx("Planned long hike", MI)}{fx("Planned climb", FT)}</div>
<table class="tr7"><tr><th>Day</th><th style="width:2.05in">What I did</th><th>Time</th><th>mi / km</th><th>Climb ft / m</th><th>Pack lb / kg</th><th>Effort 1&ndash;10</th></tr>{rows}</table>
<div class="ft"><div class="lab">My legs this week</div><div class="opts"><span>Fresh</span><span>Tired</span><span>Sore</span><span>Something hurts</span></div></div>
<div class="fx" style="height:23pt">Notes</div></div>'''
for k in range(6):
    page(f'{head("Tracker", f"Weeks {2 * k + 1} and {2 * k + 2}", "Planned vs done")}{tk(2 * k + 1)}{tk(2 * k + 2)}', 18 + k)

# ---------------- 24 gear shakedown
G1 = ["Navigation: map, compass or GPS, offline map", "Headlamp and spare batteries", "Sun: hat, sunglasses, sunscreen, lip balm", "First aid kit with blister care", "Knife or multi-tool", "Fire: lighter or matches", "Emergency shelter: space blanket or bivy", "Extra food", "Extra water or a way to treat it", "Extra clothes: warm layer and rain jacket"]
G2 = ["Broken-in shoes or boots, tested on the test hikes", "Hiking socks plus a spare pair", "Warm hat and gloves, even in summer up high", "Trekking poles", "Traction devices if snow or ice is possible", "Phone, power bank, ID, car keys", "Permit, parking or timed-entry proof", "Whistle", "Toilet paper and a bag to pack it out", "Trash bag: pack out everything"]
page(f'''{head("Big day", "Gear shakedown checklist", "Tick it the night before")}
<div class="cols">
<div><h3 style="margin-top:0">The Ten Essentials (NPS)</h3>{ck(G1)}</div>
<div><h3 style="margin-top:0">For the big day</h3>{ck(G2)}</div></div>
<div class="box" style="margin-top:10pt"><h3 style="margin-top:0">Shake it down on test hike 2</h3><p style="margin:0">Carry everything on this list on your week 10 test hike. Whatever you never touched and is not a safety item can stay home. Whatever you missed goes on the list below.</p></div>
<div class="lab" style="margin-top:6pt">My own additions</div><div class="notes"></div>''', 24)

# ---------------- 25 after the hike
page(f'''{head("After", "After the big day", "Then pick the next one")}
<div class="g2">{fx("Date")}{fx("Made it to")}
{fx("Time car to car", "<b></b>h")}{fx("Distance and climb")}
{fx("Who was there")}{fx("Weather")}</div>
<div class="lab" style="margin-top:12pt">The best moment</div><div class="wl"></div><div class="wl"></div>
<div class="lab">The hardest part, and how I got through it</div><div class="wl"></div><div class="wl"></div>
<div class="lab">What the training got right, and what I would change</div><div class="wl"></div><div class="wl"></div>
<div class="cols" style="margin-top:12pt">
<div class="box" style="margin:0"><h3 style="margin-top:0">The next few days</h3><p style="margin:0">Easy walks and gentle stretching help sore legs. Eat well, sleep, and give any blisters or aches time to heal before your next hard day.</p></div>
<div class="box" style="margin:0"><h3 style="margin-top:0">Keep what you built</h3><p style="margin:0">One long hike and one or two strength sessions a week keep most of your fitness. Start the next 12 weeks from week 5 of your level, or move up a level.</p></div></div>
<div class="g2" style="margin-top:8pt">{fx("Next goal hike")}{fx("Date")}</div>
<div class="lab" style="margin-top:12pt">Why that one</div><div class="notes"></div>''', 25)

# ---------------- 26 back page
pages.append('''<section class="page back fill"><div class="brand">HikeSupply Co.</div>
<div><h2>Sources</h2><p style="font-size:10pt;margin:6pt 0 0;max-width:6.6in">Read these for the full advice, and check official pages before every big hike.</p>
<div class="src">
<div><h3>Altitude illness</h3><p>CDC Yellow Book: High elevation travel and altitude illness.</p><div class="u">cdc.gov/yellow-book</div></div>
<div><h3>Physical Activity Guidelines</h3><p>How much activity adults need, including muscle-strengthening days.</p><div class="u">odphp.health.gov</div></div>
<div><h3>Before you start</h3><p>The free PAR-Q+ questionnaire for anyone starting more exercise.</p><div class="u">eparmedx.com</div></div>
<div><h3>The Ten Essentials and hike smart</h3><p>National Park Service safety advice, water and food on long hikes.</p><div class="u">nps.gov</div></div>
<div><h3>Parks Canada</h3><p>Trail reports, closures and safety for Canada&rsquo;s national parks.</p><div class="u">parks.canada.ca</div></div>
<div><h3>Weather</h3><p>Point forecasts for the high point of your route, and warnings.</p><div class="u">weather.gov &middot; weather.gc.ca</div></div></div></div>
<div><div class="bk">
<div><h3>Trail Ready</h3><p>Our 8-week plan for first hikes. Not there yet? Start with it, then come back to this one.</p><div class="u">hikesupplyco.com</div></div>
<div><h3>Peak Bagger&rsquo;s Logbook</h3><p>Colorado 14ers, New Hampshire 4,000-footers and Adirondack High Peaks, with a log for each summit.</p><div class="u">hikesupplyco.com</div></div></div>
<p style="margin-top:14pt;font-size:10.5pt">Thank you for buying from a small hiking shop. Train steady, start early, and enjoy the view from the top.</p></div>
<div><p style="font-size:8.4pt;max-width:6.6in">This plan is general fitness and hiking information for healthy adults. It is not medical advice and does not replace advice from your doctor or a qualified trainer. Check with a doctor before starting, stop if you feel pain or unwell, and follow park rules and posted signs. Mountains, trails and weather change: check conditions with the land manager. In an emergency call 911. For personal use: print as many copies as you like. Cover photo: Ben Mack / Pexels.</p>
<p style="font-size:10pt;margin:0;font-weight:600;color:#F5F1EA">hikesupplyco.com</p></div></section>''')

html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../_kit/brand.css">{base}{CSS}</head><body>{"".join(pages)}</body></html>'
open(os.path.join(here, "index.html"), "w").write(html)
print("ok", len(pages))
