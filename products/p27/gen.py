"""Generates index.html for p27 (Snowshoeing for Beginners). Run: python3 gen.py
Base CSS is taken from p21 (same kit blocks), plus the p27 extras below."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
T = "Snowshoeing for Beginners"
base = "".join(re.findall(r"<style>.*?</style>", open(os.path.join(here, "..", "p21", "index.html")).read(), re.S))

CSS = """<style>
.cover.photo .cphoto{background-position:center 30%}
.tbl td{font-size:10.2pt;padding:6pt 6pt}
.tbl td:first-child{font-weight:600;color:var(--forest);white-space:nowrap}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10pt 14pt}
.two>div{background:#fff;border:1pt solid #CFC7B6;border-radius:8pt;padding:10pt 12pt}
.two h3{margin:0 0 4pt;font-size:13pt}
.two p,.two ul{margin:0;font-size:10.6pt;line-height:1.5}
.two ul{padding-left:14pt}
.tag{display:inline-block;font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--clay);margin-bottom:4pt}
.wlog{background:#fff;border:1pt solid #CFC7B6;border-radius:9pt;padding:10pt 13pt 8pt;height:4.42in;display:flex;flex-direction:column}
.wlog+.wlog{margin-top:12pt}
.wlog .top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.4pt solid var(--forest);padding-bottom:4pt}
.wlog .top h3{margin:0;font-size:13pt}
.wlog .top span{font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--sage)}
.wlog .fl{height:22pt}
.wlog .opts{font-size:8.6pt;margin-top:4pt}
.wlog .ol{font:700 7pt/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--forest);margin:7pt 0 0}
.wlog .wl{height:21pt}
.tally{display:grid;grid-template-columns:repeat(10,1fr);gap:6pt;margin-top:6pt}
.tally div{height:0.5in;border:1pt solid #CFC7B6;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font:600 9pt/1 var(--serif);color:#A39C8D;width:0.5in;justify-self:center}
.sk>div{display:grid;grid-template-columns:14pt 1fr 1.3in;gap:8pt;align-items:end;border-bottom:0.8pt solid #CFC7B6;padding:7pt 0 4pt;font-size:10pt}
.sk i{width:11pt;height:11pt;border:1.3pt solid var(--forest);border-radius:2pt;background:#fff;align-self:center}
.sk span.d{font:600 7pt/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--sage);text-align:right}
.tr3 .fl{height:24pt}
.sign{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10pt}
.sign>div{border-top:2pt solid var(--forest);padding-top:6pt}
.sign h3{margin:0 0 3pt;font-size:12pt}
.sign p{margin:0;font-size:10.4pt;line-height:1.5}
.t10 p{font-size:10.2pt;line-height:1.45}
.lnt p{font-size:10.6pt;line-height:1.5}
.wlog .nl{flex:1 1 0;min-height:0;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 21pt,#CFC7B6 21pt,#CFC7B6 21.8pt)}
.tr3 .fl{height:36pt}
.fl.fw{border-color:#6C7E6E;color:#F5F1EA}
html.bw .fl.fw{color:#222;border-color:#999}
.tally div{width:0.56in;height:0.56in}
.sk>div{padding:9pt 0 5pt}
html.bw .two>div,html.bw .wlog,html.bw .tally div{background:#fff}
</style>"""

pages = []
def page(body, n, cls="fill"):
    folio = f'<div class="folio"><span>{T}</span><span>{n}</span></div>' if n else ""
    pages.append(f'<section class="page {cls}">{body}{folio}</section>')
def head(kicker, title, right):
    return f'<div class="ph"><div><div class="kicker" style="margin-bottom:5pt">{kicker}</div><h2>{title}</h2></div><div class="r">{right}</div></div>'

# 1 cover
pages.append('''<section class="page cover photo fill"><div class="cphoto"></div><div class="cshade"></div><div class="brand" style="position:relative">HikeSupply Co.</div>
<div class="art bwart"><svg width="500" height="320" viewBox="0 0 500 320" fill="none" stroke="#2C3B2E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M0 230 L120 110 L180 160 L270 60 L380 170 L430 130 L500 190"/><path d="M245 88 l25 -28 l25 30 l-14 -6 l-11 10 l-12 -9z"/>
<path d="M0 280 q120 -30 250 -10 t250 0"/>
<ellipse cx="190" cy="296" rx="22" ry="9"/><ellipse cx="300" cy="286" rx="22" ry="9"/>
<path d="M120 300 l6 -3 M150 296 l6 -3 M230 290 l6 -3 M260 288 l6 -3 M345 282 l6 -3 M375 280 l6 -3"/></svg></div>
<div style="position:relative"><h1>Snowshoeing for Beginners</h1><p class="sub" style="max-width:6.2in">A plain guide to your first winter outings on snowshoes: when to use them, renting and sizing, what to wear, how to walk uphill and down, trail manners and staying safe, plus a day checklist, a trip plan and a winter trail log for 10 outings.</p>
<div class="meta" style="margin-top:22pt"><span>20 printable pages</span><span>Miles and km, &deg;F and &deg;C</span><span>US and Canada</span></div></div></section>''')

# 2 how to use
page(f'''<div class="kicker">Start here</div><h2>How to use this guide</h2>
<p class="lead">Snowshoes let you walk on snow that would swallow your boots. If you can hike, you can snowshoe: this guide gets you through your first outings and gives you a place to record the whole season.</p>
<div class="steps2">
<div><div class="n">1</div><div><h3>Read the short guide</h3><p>Pages 3 to 10 cover when snowshoes help, renting and sizing, clothing, your first outing, how to walk, trail manners, cold and short days, and avalanche awareness.</p></div></div>
<div><div class="n">2</div><div><h3>Print the checklists</h3><p>The day checklist (page 11) and the trip plan (page 12) are made to print before every outing. Leave the trip plan with someone at home.</p></div></div>
<div><div class="n">3</div><div><h3>Set a season goal</h3><p>Page 13 is for your winter goals: how many outings, which new trails and which skills you want to try.</p></div></div>
<div><div class="n">4</div><div><h3>Log every outing</h3><p>Pages 14 to 18 hold 10 outings: snow, temperature, distance, time, traction and what worked. By spring you will know your gear and your trails.</p></div></div></div>
<div class="box" style="margin-top:14pt"><h3 style="margin-top:0">Print tips</h3><p style="margin:0">Print on US Letter or A4 at 100% (or "fit to page"). The printer-friendly file uses much less ink. Print the checklist, trip plan and log pages as often as you like for your own use. A clipboard or a page protector keeps the log dry in the car.</p></div>
<div class="warn"><b>Winter is less forgiving.</b> Days are short, cold makes small problems bigger and trails can close. Check the official site of the park or forest before every outing, start small, and turn back early rather than late.</div>
<div class="lab" style="margin-top:8pt">My first snowshoe outing is planned for</div><div class="wl"></div>''', 2)

# 3 why snowshoe
page(f'''{head("The basics", "Snowshoes, spikes or just boots?", "Match the traction<br>to the snow")}
<p class="lead">Snowshoes spread your weight over a bigger area so you float on deep, soft snow instead of sinking. They are not the answer for every winter trail.</p>
<div class="two">
<div><span class="tag">Snowshoes work best</span><h3>Deep or soft snow</h3><ul><li>Fresh or unpacked snow where your boots sink in past the ankle</li><li>Trails after a storm, before anyone has packed them down</li><li>Marked snowshoe routes and meadows with a good snow cover</li><li>Most modern snowshoes have metal teeth (crampons) underneath that grip on firm snow too</li></ul></div>
<div><span class="tag">Spikes work best</span><h3>Packed snow and ice</h3><ul><li>Busy trails where snow is packed hard by many feet</li><li>Icy patches, frozen puddles and refrozen slush</li><li>Thin snow over rock or roots</li><li>Traction like chain ice cleats is lighter and easier to walk in here than snowshoes</li></ul></div></div>
<h3>A simple test at the trailhead</h3>
<table class="tbl"><tr><th>What you see</th><th>What to use</th></tr>
<tr><td>Boots sink in past the ankle</td><td>Snowshoes. Walking without them is tiring and leaves deep holes ("postholes") that make the trail worse for others.</td></tr>
<tr><td>Packed, firm snow</td><td>Boots with traction (spikes or cleats). Carry snowshoes if deep snow may come higher up.</td></tr>
<tr><td>Ice or hard refrozen crust</td><td>Spikes or cleats. On steep, icy slopes neither is enough: that is terrain for trained people with crampons and an ice axe.</td></tr>
<tr><td>Mixed: packed below, deep above</td><td>Start in spikes and carry snowshoes, or the other way round. Change when the snow changes.</td></tr></table>
<div class="box"><p style="margin:0">Many winter hikers carry both. Snow changes during the day: soft in the afternoon sun, icy again when shade comes back.</p></div><div class="lab" style="margin-top:10pt">My notes</div><div class="notes"></div>''', 3)

# 4 renting vs buying
page(f'''{head("Gear", "Renting or buying, and sizing", "Rent first, buy<br>when you know")}
<p class="lead">Rent for your first two or three outings. Many outdoor shops, Nordic ski centers and some parks rent snowshoes, often with poles.</p>
<h3>What to ask at the rental shop</h3>
<ul class="check" style="columns:2;column-gap:20pt">
<li>Is this size right for my weight with my pack?</li><li>Do the bindings fit my winter boots?</li><li>Do they have heel lifts for climbing?</li><li>Do they have crampons underneath?</li><li>Are poles with snow baskets included?</li><li>How do I tighten and release the bindings?</li><li>When must I bring them back?</li><li>What does it cost per day, and for a weekend?</li></ul>
<h3>Sizing: go by total weight, not body weight</h3>
<p>Every snowshoe maker publishes a load range for each size. Add your body weight, your clothes and your pack, and pick the size whose range fits. Longer and wider snowshoes float better in deep powder but are heavier and harder to turn.</p>
<table class="tbl"><tr><th>Typical length</th><th>Typical total load</th><th>Good for</th></tr>
<tr><td>21 to 22 in (53 to 56 cm)</td><td>up to about 150 to 180 lb (68 to 82 kg)</td><td>Lighter hikers, packed trails, rolling terrain</td></tr>
<tr><td>25 in (about 64 cm)</td><td>about 150 to 220 lb (68 to 100 kg)</td><td>Most adults on trails and mixed snow</td></tr>
<tr><td>30 in (about 76 cm) and up</td><td>about 200 to 280 lb (90 to 127 kg)</td><td>Heavier loads and deep, light powder</td></tr></table>
<p class="small">These are only typical ranges. Ranges differ from brand to brand: always check the maker's chart or the rental shop's advice for the exact model.</p>
<div class="two" style="margin-top:6pt">
<div><h3>Snow type matters</h3><p>Light, dry powder needs more surface to keep you up. Wet, heavy snow and packed trails hold you up with a smaller snowshoe.</p></div>
<div><h3>Before you buy</h3><p>Note on your log pages (14 to 18) which size felt right and in what snow. That tells you what to buy.</p></div></div>''', 4)

# 5 what to wear
page(f'''{head("Clothing", "What to wear", "Dress in layers,<br>start a little cool")}
<p class="lead">Snowshoeing is hard work, so you warm up fast. The goal is to stay dry: sweat chills you as soon as you stop.</p>
<div class="two">
<div><h3>Layers on top</h3><ul><li>Base layer of merino wool or synthetic, never cotton</li><li>Warm mid layer: fleece or a light insulated jacket</li><li>Wind and waterproof shell</li><li>A warm puffy jacket in the pack for stops</li></ul></div>
<div><h3>Legs</h3><ul><li>Synthetic or wool base layer on cold days</li><li>Water-resistant hiking or soft-shell pants</li><li>Waterproof pants in wet snow</li><li>Gaiters keep snow out of your boots</li></ul></div>
<div><h3>Feet</h3><ul><li>Waterproof, insulated winter boots that fit the bindings</li><li>Wool or synthetic socks, plus a dry spare pair</li><li>Boots not laced too tight: tight boots get cold</li></ul></div>
<div><h3>Hands, head and eyes</h3><ul><li>Thin gloves for moving, warm mittens for stops</li><li>Warm hat and a neck gaiter or buff</li><li>Sunglasses: snow reflects a lot of sunlight</li><li>Sunscreen and lip balm, even in winter</li></ul></div></div>
<h3>A starting point by temperature</h3>
<table class="tbl"><tr><th>Temperature</th><th>While moving</th><th>Add when you stop</th></tr>
<tr><td>32 to 40 &deg;F (0 to 4 &deg;C)</td><td>Base layer, light mid layer, shell in the pack</td><td>Warm jacket, hat</td></tr>
<tr><td>15 to 32 &deg;F (&minus;9 to 0 &deg;C)</td><td>Base layer, mid layer, shell when windy</td><td>Puffy jacket, mittens</td></tr>
<tr><td>Below 15 &deg;F (&minus;9 &deg;C) or strong wind</td><td>Warmer base and mid layers, shell, face cover</td><td>Everything, and keep the stop short</td></tr></table>
<p class="small">Everyone feels cold differently. Wind makes it feel much colder: check the wind chill in the forecast, not only the temperature.</p><div class="lab" style="margin-top:10pt">My notes</div><div class="notes"></div>''', 5)

# 6 first outing
page(f'''{head("Plan", "Your first outing", "Short, marked,<br>and back early")}
<p class="lead">Choose a short, easy trail for the first time: you will be slower than in summer and use more energy than you expect.</p>
<div class="t10">
<div><div class="n">1</div><div><h3>Pick a marked trail</h3><p>A groomed or marked snowshoe trail at a Nordic center, state or provincial park, or national forest is ideal. Look for flat or gently rolling terrain.</p></div></div>
<div><div class="n">2</div><div><h3>Keep it short</h3><p>About 1 to 3 miles (2 to 5 km) is plenty. Many beginners cover about 1 to 2 miles (1.5 to 3 km) per hour on packed snow, and less when breaking trail.</p></div></div>
<div><div class="n">3</div><div><h3>Check the official site</h3><p>Look at the park or forest website for snow conditions, closures, road access, parking and whether snowshoeing is allowed. Winter roads and gates often close.</p></div></div>
<div><div class="n">4</div><div><h3>Check the forecast</h3><p>Temperature, wind chill and new snow. Skip the day if a storm is coming or it is far colder than you are dressed for.</p></div></div>
<div><div class="n">5</div><div><h3>Set a turnaround time</h3><p>Decide before you start when you will turn back, whatever happens. Leave enough time to be at the car well before sunset.</p></div></div>
<div><div class="n">6</div><div><h3>Go with someone</h3><p>Bring a friend for the first outings, or join a guided walk. Many parks and centers run them in winter.</p></div></div></div>
<div class="box" style="margin-top:12pt"><h3 style="margin-top:0">At the trailhead</h3><p style="margin:0">Put the snowshoes on where the snow starts. Set the bindings snug around your boots with the ball of your foot over the pivot point. Adjust your poles a little shorter for uphill, a little longer for downhill. Take a short test walk near the car and tighten anything that slips.</p></div>
<div class="lab">Trails I want to try first</div><div class="notes"></div>''', 6)

# 7 how to walk
page(f'''{head("Skills", "How to walk on snowshoes", "Practise on easy<br>ground first")}
<div class="lnt">
<div><div class="n">1</div><div><h3>Walking on the flat</h3><p>Walk with a slightly wider stance than normal so the frames do not hit each other. Lift each foot a little and let the tail drag. Use your poles as in hiking, with snow baskets on.</p></div></div>
<div><div class="n">2</div><div><h3>Going uphill</h3><p>Lean slightly forward and kick the toe of the snowshoe into the slope so the front crampon bites. On long climbs, flip up the heel lifts to save your calves. Take shorter steps and slow down.</p></div></div>
<div><div class="n">3</div><div><h3>Going downhill</h3><p>Keep your knees bent and your weight slightly back, and step down heel first so the crampons grip. Lower the heel lifts. Use your poles in front of you. Take it slow: downhill is where most falls happen.</p></div></div>
<div><div class="n">4</div><div><h3>Crossing a slope</h3><p>Kick the uphill edge of each snowshoe into the snow to make a flat step. Keep your weight on the uphill side. If the slope feels too steep, go around it or turn back.</p></div></div>
<div><div class="n">5</div><div><h3>Turning around</h3><p>On the flat, walk in a small half circle. On a slope, make the turn on a flatter spot, step by step, instead of crossing the tails.</p></div></div>
<div><div class="n">6</div><div><h3>Breaking trail</h3><p>Walking through fresh, deep snow is hard work. In a group, take turns at the front and let the leader drop back to rest.</p></div></div></div>
<div class="box forest" style="margin-top:12pt"><h3>Getting up after a fall</h3><p style="margin:0">Falls in soft snow are common and usually soft. Roll onto your side or back and turn so your snowshoes are below you and across the slope. Take the pack off if it pins you. Get onto your knees, then use your poles (or both poles laid crossed on the snow as a platform) to push yourself up. Shake the snow out of your sleeves before you go on.</p></div><div class="lab" style="margin-top:10pt">My notes</div><div class="notes"></div>''', 7)

# 8 trail manners
page(f'''{head("Etiquette", "Trail manners in winter", "Share the snow<br>with everyone")}
<p class="lead">Winter trails are shared by snowshoers, skiers, winter hikers, fat bikes and sometimes snowmobiles. A few simple habits keep everyone happy.</p>
<div class="sign">
<div><h3>Stay off ski tracks</h3><p>Groomed cross-country ski tracks take hours to make. Never walk on the set track grooves. Walk beside them, or on the trails marked for snowshoes.</p></div>
<div><h3>Follow trail signs</h3><p>Some trails are only for skiers, some only for snowshoes, some are shared. Read the trailhead signs and the park map.</p></div>
<div><h3>Make room</h3><p>Step aside for skiers coming downhill: they cannot stop as easily as you can. Walk single file on narrow trails.</p></div>
<div><h3>Dogs only where allowed</h3><p>Many winter and groomed trails do not allow dogs. Where they are allowed, keep them on a leash and pick up after them.</p></div>
<div><h3>Leave No Trace</h3><p>Pack out all trash, even tissues and food scraps. Use the restroom at the trailhead. Give wildlife lots of space: winter is a hard time for animals.</p></div>
<div><h3>Pay the fee</h3><p>Nordic centers and some parks charge a trail fee or need a pass. The fee pays for grooming and parking.</p></div></div>
<div class="warn" style="margin-top:14pt"><b>Hunting seasons.</b> In some areas hunting seasons run into winter. Check the state or provincial wildlife agency for dates, and wear bright colours like blaze orange in areas where hunting is allowed.</div>
<div class="lab" style="margin-top:6pt">Trails near me where snowshoes are allowed</div><div class="notes"></div>''', 8)

# 9 cold and short days
page(f'''{head("Safety", "Cold and short days", "Plan around<br>daylight")}
<p class="lead">In December there may be only nine or ten hours of daylight, and fewer in the north. Cold drains batteries, freezes water and turns a small delay into a problem.</p>
<div class="two">
<div><h3>Plan around daylight</h3><ul><li>Check the sunset time and plan to be back at the car at least an hour before</li><li>Set a turnaround time and keep it</li><li>Carry a headlamp with fresh or charged batteries, even on short outings</li></ul></div>
<div><h3>Keep water drinkable</h3><ul><li>Insulated bottle with a warm drink</li><li>Carry bottles upside down: water freezes at the top first, so the lid stays clear</li><li>Hoses on hydration packs freeze easily in the cold</li><li>Drink and eat often: cold burns energy</li></ul></div>
<div><h3>Keep your phone warm</h3><ul><li>Cold drains batteries fast: keep the phone in an inside pocket</li><li>Download the trail map before you go</li><li>Carry a small power bank</li></ul></div>
<div><h3>Stay dry</h3><ul><li>Open the jacket or take off a layer before you sweat</li><li>Change into dry socks or gloves if they get wet</li><li>Put the warm jacket on as soon as you stop</li></ul></div></div>
<div class="warn" style="margin-top:12pt"><b>Signs to stop, warm up and head back:</b> shivering that will not stop; numb, white or waxy patches of skin on the face, fingers or toes; clumsy hands; stumbling; slurred speech; confusion or unusual tiredness in anyone in the group. Get out of the wind, add dry layers, share warm drinks and food, and go back to the car. These can be signs of frostbite or hypothermia: if they get worse or do not improve, call 911 (US and Canada) and get medical help.</div>
<p class="small">This is general outdoor information, not medical advice. For more, see the cold weather pages of the CDC (cdc.gov) and the Government of Canada (canada.ca), and the National Weather Service (weather.gov) or Environment Canada (weather.gc.ca) for forecasts and wind chill.</p><div class="lab" style="margin-top:10pt">My notes</div><div class="notes"></div>''', 9)

# 10 avalanche awareness
page(f'''{head("Safety", "Avalanche awareness", "Beginners stay<br>out of avalanche terrain")}
<p class="lead">Avalanches can happen anywhere there is enough snow on a steep enough slope. A beginner's job is simple: stay out of avalanche terrain.</p>
<div class="box forest"><h3>The rule for this guide</h3><p style="margin:0">Choose trails that stay in gentle, open or wooded terrain, away from steep slopes above and below you. Do not go into avalanche terrain unless you have avalanche training, the right rescue gear (transceiver, probe and shovel) and partners who know how to use it.</p></div>
<div class="two" style="margin-top:6pt">
<div><h3>What avalanche terrain looks like</h3><ul><li>Open slopes steeper than about 30 degrees</li><li>The flat runout zone at the bottom of those slopes</li><li>Gullies, bowls and cornices on ridges</li><li>Paths cleared of trees by past slides</li></ul></div>
<div><h3>Summer trails can be different in winter</h3><p>A trail that is safe in July can cross avalanche paths in January. Use trails the park or forest marks for winter use, and read its winter page.</p></div>
<div><h3>Check the forecast</h3><p>In the US, find your regional avalanche center at avalanche.org. In Canada, check Avalanche Canada at avalanche.ca. Some parks post their own avalanche information.</p></div>
<div><h3>Take a course</h3><p>If you want to go beyond marked trails, take a recognised avalanche course first. Avalanche.org and Avalanche Canada list training providers.</p></div></div>
<h3>Signs of unstable snow: turn around</h3>
<ul class="check" style="columns:2;column-gap:20pt">
<li>Recent avalanches on nearby slopes</li><li>Cracks shooting out from your snowshoes</li><li>"Whumpf" sounds as the snow settles</li><li>Lots of new snow or strong wind in the last day or two</li><li>Fast warming or rain on snow</li><li>An avalanche warning for the area</li></ul><div class="lab" style="margin-top:10pt">My notes</div><div class="notes"></div>''', 10)

# 11 checklist
page(f'''{head("Printable checklist", "Snowshoe day checklist", "Pack the night<br>before")}
<div class="ck3">
<div><h3>Traction and travel</h3><ul class="check"><li>Snowshoes, bindings checked</li><li>Poles with snow baskets</li><li>Spikes or ice cleats</li><li>Trail map, downloaded or paper</li><li>Phone, charged</li><li>Small power bank</li><li>Headlamp and spare batteries</li><li>Trip plan left with someone (page 12)</li><li>Park pass or trail fee</li></ul></div>
<div><h3>Clothing</h3><ul class="check"><li>Base layer (no cotton)</li><li>Mid layer</li><li>Wind and waterproof shell</li><li>Warm puffy jacket for stops</li><li>Gaiters</li><li>Insulated waterproof boots</li><li>Spare wool socks</li><li>Gloves and warm mittens</li><li>Hat and neck gaiter</li><li>Sunglasses or goggles</li></ul></div>
<div><h3>Food, water, safety</h3><ul class="check"><li>Insulated bottle, warm drink</li><li>Extra water</li><li>Snacks that do not freeze hard</li><li>Sunscreen and lip balm</li><li>First-aid kit</li><li>Emergency blanket or bivy</li><li>Hand warmers</li><li>Whistle</li><li>Sit pad</li><li>Trash bag</li></ul></div></div>
<div class="box" style="margin-top:10pt"><h3 style="margin-top:0">In the car</h3><p style="margin:0">Dry clothes and socks, a warm drink in a thermos, a snow brush and small shovel, a blanket, and enough fuel. Winter roads can close or slow down.</p></div>
<div class="lab">Also bring</div><div class="notes"></div>''', 11)

# 12 trip plan
page(f'''{head("Fill in", "Trip plan", "Leave a copy<br>with someone")}
<div class="tr3"><div class="f2"><div class="fl">Name(s)</div><div class="fl">Date</div>
<div class="fl">Park or forest</div><div class="fl">Trailhead</div>
<div class="fl">Route</div><div class="fl">Distance <span class="u"><b></b>mi / <b></b>km</span></div>
<div class="fl">Car make, colour, plate</div><div class="fl">Phone number(s)</div></div>
<div class="lab" style="margin-top:12pt">Timing</div>
<div class="f3"><div class="fl">Start time</div><div class="fl">Turnaround time</div><div class="fl">Back at car by</div>
<div class="fl">Sunset</div><div class="fl">Home by</div><div class="fl">Check-in with</div></div>
<div class="lab" style="margin-top:12pt">Conditions</div>
<div class="f3"><div class="fl">High <span class="u"><b></b>&deg;F/&deg;C</span></div><div class="fl">Low <span class="u"><b></b>&deg;F/&deg;C</span></div><div class="fl">Wind chill</div>
<div class="fl">New snow</div><div class="fl">Avalanche rating</div><div class="fl">Road status</div></div>
<div class="lab" style="margin-top:12pt">We are carrying</div>
<div class="opts"><span>Snowshoes</span><span>Spikes</span><span>Headlamps</span><span>First-aid kit</span><span>Emergency blanket</span><span>Extra layers</span><span>Power bank</span><span>Map</span></div>
<div class="lab" style="margin-top:12pt">Plan B if the trail is closed or conditions are bad</div><div class="wl"></div><div class="wl"></div></div>
<div class="box forest" style="margin-top:14pt"><h3>If we are not back</h3><p style="margin:0 0 8pt">If you have not heard from us by this time, call 911 (US and Canada) or the park or forest office and give them this page.</p>
<div class="fl fw">Call for help if no word by</div><div class="fl fw">Park or forest office phone</div></div>''', 12)

# 13 season goals
page(f'''{head("Goals", "My snowshoe season", "Winter")}
<div class="f2"><div class="fl">Season</div><div class="fl">Goal: number of outings</div></div>
<div class="lab" style="margin-top:12pt">Tick off each outing</div>
<div class="tally">{"".join(f"<div>{i}</div>" for i in range(1, 21))}</div>
<div class="lab" style="margin-top:14pt">New trails I want to snowshoe</div>
<div class="wl"></div><div class="wl"></div><div class="wl"></div><div class="wl"></div>
<div class="lab" style="margin-top:14pt">Skills and firsts to try</div>
<div class="sk">
<div><i></i><span>Use the heel lifts on a long climb</span><span class="d">Date</span></div>
<div><i></i><span>Break trail after fresh snow</span><span class="d">Date</span></div>
<div><i></i><span>Get up from a fall without help</span><span class="d">Date</span></div>
<div><i></i><span>Join a guided snowshoe walk</span><span class="d">Date</span></div>
<div><i></i><span>Snowshoe at sunrise (back well before dark)</span><span class="d">Date</span></div>
<div><i></i><span>Take a friend on their first outing</span><span class="d">Date</span></div>
<div><i></i><span>Try a new park or forest</span><span class="d">Date</span></div>
<div><i></i><span>Learn avalanche basics (a free online course or talk)</span><span class="d">Date</span></div></div>
<div class="tot" style="margin-top:14pt"><div>Outings</div><div>Total miles / km</div><div>New trails</div><div>Best day</div></div>''', 13)

# 14-18 logs
SNOW = "<span>Powder</span><span>Packed</span><span>Wet / heavy</span><span>Crust</span><span>Ice</span>"
TRAC = "<span>Snowshoes</span><span>Spikes / cleats</span><span>Boots only</span>"
def logbox(n):
    return f'''<div class="wlog"><div class="top"><h3>Outing {n}</h3><span>Date ______________</span></div>
<div class="f2"><div class="fl">Trail</div><div class="fl">Park or area</div>
<div class="fl">Distance <span class="u"><b></b>mi / <b></b>km</span></div><div class="fl">Time on trail</div>
<div class="fl">Temperature <span class="u"><b></b>&deg;F / <b></b>&deg;C</span></div><div class="fl">Climb <span class="u"><b></b>ft / <b></b>m</span></div></div>
<div class="ol">Snow</div><div class="opts">{SNOW}</div>
<div class="ol">Traction used</div><div class="opts">{TRAC}</div>
<div class="f2"><div class="fl">Who came</div><div class="fl">Snowshoe size</div></div>
<div class="fl">What worked</div><div class="fl">Next time</div><div class="nl"></div></div>'''
for p in range(5):
    page(f'''{head("Winter trail log", "My outings", f"Outings {2*p+1} and {2*p+2}")}{logbox(2*p+1)}{logbox(2*p+2)}''', 14 + p)

# 19 official sources
page(f'''{head("Before every outing", "Official sources", "Check these,<br>not old posts")}
<p class="lead">Conditions change week to week in winter. These official sites have the current word on closures, snow and safety.</p>
<div class="res">
<div><h3>National Park Service</h3><p>Each park's page has alerts, winter road closures and where snowshoeing is allowed. Some parks run ranger-led snowshoe walks.</p><div class="u">nps.gov</div></div>
<div><h3>US Forest Service</h3><p>National forest pages list winter trails, sno-parks, road status and permits.</p><div class="u">fs.usda.gov</div></div>
<div><h3>Parks Canada</h3><p>Trail conditions, winter closures and avalanche information for Canada's national parks.</p><div class="u">parks.canada.ca</div></div>
<div><h3>State and provincial parks</h3><p>Many have groomed or marked winter trails and rent snowshoes. Check your state or provincial parks website.</p><div class="u">Your state or province</div></div>
<div><h3>Avalanche forecasts, US</h3><p>Find your regional avalanche center, the daily forecast and training providers.</p><div class="u">avalanche.org</div></div>
<div><h3>Avalanche forecasts, Canada</h3><p>Avalanche Canada forecasts, trip planning and courses.</p><div class="u">avalanche.ca</div></div>
<div><h3>Weather</h3><p>Forecasts, wind chill and winter storm warnings.</p><div class="u">weather.gov &middot; weather.gc.ca</div></div>
<div><h3>Cold weather health</h3><p>Frostbite and hypothermia: signs and what to do.</p><div class="u">cdc.gov &middot; canada.ca</div></div>
<div><h3>Leave No Trace</h3><p>The seven principles, including winter travel tips.</p><div class="u">lnt.org</div></div>
<div><h3>Wildlife agencies</h3><p>Hunting season dates and where to wear blaze orange.</p><div class="u">Your state or province</div></div></div>
<div class="lab" style="margin-top:12pt">My local sources and phone numbers</div><div class="notes"></div>''', 19)

# 20 back page
pages.append(f'''<section class="page back fill"><div class="brand">HikeSupply Co.</div>
<div><h2>Keep going all winter</h2>
<div class="bk" style="margin-top:14pt">
<div><h3>Winter Hiking Guide &amp; Cold-Weather Checklist</h3><p>Our full guide to winter hiking: layering, cold, short days and safety, with checklists.</p><div class="u">hikesupplyco.com</div></div>
<div><h3>Chain Ice Cleats</h3><p>Stainless steel spikes that slip over your boots, for packed snow and icy trails where snowshoes are too much.</p><div class="u">hikesupplyco.com</div></div></div>
<p style="margin-top:22pt;font-size:11pt;max-width:6.4in">Thank you for buying from a small hiking shop. If this guide helped you, we would love to hear about your first snowshoe outing.</p></div>
<div><p style="font-size:8.6pt;max-width:6.6in">This guide gives general outdoor information, not medical or avalanche safety training. Check the official website of the park or forest and the weather and avalanche forecasts before every outing, follow the snowshoe maker's instructions, and stay within your experience. For personal use: print as many copies as you like for yourself and your own household. Cover photo: Simon Migaj / Pexels.</p>
<p style="font-size:10pt;margin:0;font-weight:600;color:#F5F1EA">hikesupplyco.com</p></div></section>''')

html = f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../_kit/brand.css">{base}{CSS}</head><body>{"".join(pages)}</body></html>'
open(os.path.join(here, "index.html"), "w").write(html)
print("ok", len(pages))
