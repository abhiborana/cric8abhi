# Crex response key map

## What the four payloads are doing

The app is using a **dictionary + transport** pattern:

1. `index.js` stores resolved entity metadata: team/series/venue/player names, short codes, theme colors, freshness flags, and countdown labels.
2. `liveMatchesResp.js`, `iv4Resp.js`, and `sv3Resp.js` carry compact ids and encoded state. The UI must hydrate those ids from `index.js` and then remap them into view models.

### Resolved ids from `index.js` that appear in these payloads
- `VQ` → Bhopal Leopards (`BL`) [team]
- `170` → Bundelkhand Bulls (`BB`) [team]
- `171` → Chambal Ghariyals (`CG`) [team]
- `1HK` → Ujjain Falcons (`UF`) [team]
- `186` → Indore Pink Panthers (`IPP`) [team]
- `VT` → Malwa Stallions (`MS`) [team]
- `10M` → UP Brij Stars (`UPBS`) [team]
- `10O` → MP Tigers (`MPT`) [team]
- `17V` → England A (`ENG-A`) [team]
- `IE` → South Africa A (`SA-A`) [team]
- `6S` → India A (`IND-A`) [team]
- `RK` → Sri Lanka A (`SL-A`) [team]
- `10K` → Northern Challengers (`NC`) [team]
- `10J` → Southern Spartans (`SS`) [team]
- `1GF` → Liege Red Lions (`LRL`) [team]
- `1GJ` → Akcel United Brussels (`AUB`) [team]
- `1GG` → JB Bruges (`JBB`) [team]
- `1GH` → Ghent Gladiators (`GHG`) [team]
- `1GI` → Antwerp Anchors (`ANA`) [team]
- `1I2` → Alembic Warriors (`AW`) [team]
- `1I1` → A4 Power Strikers (`APS`) [team]
- `1I4` → Diamond Dazzlers (`DD`) [team]
- `1I0` → Ami Super Avengers (`ASA`) [team]
- `19D` → MSC Maratha Royals (`MMR`) [team]
- `19F` → Triumph Knights Mumbai North East (`TKM`) [team]
- `19B` → Bandra Blasters (`BB`) [team]
- `199` → Arcs Andheri (`AA`) [team]
- `19E` → SoBo Mumbai Falcons (`SMF`) [team]
- `198` → Aakash Tigers MWS (`ATM`) [team]
- `194` → Orange Tigers (`ORT`) [team]
- `197` → Nagpur Heroz (`NAH`) [team]
- `195` → Bharat Rangers (`BHR`) [team]
- `196` → Pagariya Strikers Nagpur (`PAS`) [team]
- `19J` → Neco Master Blaster (`NMB`) [team]
- `15` → Oman (`OMA`) [team]
- `HP` → Malaysia (`MAS`) [team]
- `13` → Hong Kong (`HK`) [team]
- `19` → Nepal (`NEP`) [team]
- `12` → Netherlands (`NED`) [team]
- `CD` → United States (`USA`) [team]
- `O` → India (`IND`) [team]
- `Y` → Afghanistan (`AFG`) [team]
- `W` → Bangladesh (`BAN`) [team]
- `Q` → Australia (`AUS`) [team]
- `V` → West Indies (`WI`) [team]
- `T` → Sri Lanka (`SL`) [team]
- `S` → England (`ENG`) [team]
- `R` → New Zealand (`NZ`) [team]
- `3T` → New Road, Worcester [venue]
- `64` → Sher-e-Bangla National Stadium, Mirpur, Dhaka [venue]

## `index.js` structure

Confirmed patterns:

| Pattern | Meaning | Example |
|---|---|---|
| `t_<id>_name` | team display name | `t_17V_name = England A` |
| `t_<id>_short` | team short code | `t_17V_short = ENG-A` |
| `t_<id>_dc` | team dark/base color | `t_17V_dc = #213365` |
| `t_<id>_uc` | team accent/light color | `t_17V_uc = #4662AC` |
| `t_<id>_cc` | team contrast/combined color token | `t_17V_cc = 0-#5D83A3` |
| `s_<id>_name` | series/tournament name | `s_2HV_name = South Africa A tour of England 2026` |
| `s_<id>_short` | series short label | `s_2HV_short = SA-A vs ENG-A 2026` |
| `s_<id>_tour` | tour flag | `s_2HV_tour = 1` |
| `v_<id>_name` | venue name | `v_3T_name = New Road, Worcester` |
| `p_<id>_name` | player name | `p_DG1_name = Abhishek Batra` |
| `<id>_countdown` | live countdown string | `12FQ_countdown = 01h : 33m` |
| `teamtimestamp` / `seriestimestamp` / `venuetimestamp` / `playertimestamp` | freshness markers | epoch ms |
| `teamMapFlag` / `seriesMapFlag` / `venueMapFlag` / `playerMapFlag` | map availability flags | `1` |

### Practical meaning

- If a live response says `b: "17V"`, the UI should resolve that through `index.js` to **England A**.
- If it says `q: "^2HV"`, strip the `^` and resolve `2HV` to **South Africa A tour of England 2026**.
- If it says `v: "3T"`, resolve the venue id to **New Road, Worcester**.

## `liveMatchesResp.js` key map

| Key | Meaning | Confidence |
|---|---|---|
| `matchKey` | Unique match identifier | confirmed |
<!-- | `a` | Compressed live-state / meta token used for UI decoration | uncertain | -->
| `ac` | Administrative note such as rain / wet outfield | confirmed |
| `b` | Team A id | confirmed |
| `c` | Team B id | confirmed |
<!-- | `cb` | Compact sub-state token; usually empty | uncertain | -->
<!-- | `cc` | Current innings / side counter | likely | -->
<!-- | `d` | Match type enum (1,2,4,6 etc.) | likely | -->
<!-- | `dt_id` | External data-provider id | confirmed | -->
| `e` | Match number | confirmed |
<!-- | `es_id` | Event status id / sub-status | likely | -->
| `f` | priority order | confirmed |
| `flb` | Favorite/live-betting style string: team id + odds/meta | confirmed |
| `fo` | Format label | confirmed |
<!-- | `fs` | Fixture/status ordinal used for sorting | likely | -->
<!-- | `fta` | Format total overs / innings limit (usually 300) | confirmed | -->
<!-- | `g` | Progress / innings completion marker | likely | -->
<!-- | `gc` | Extra counter / graph counter | uncertain | -->
<!-- | `gi` | Grouping index | likely | -->
<!-- | `h` | Progress / hidden marker | likely | -->
<!-- | `i` | Current innings flag / phase flag | likely | -->
| `j` | Score string for team A | confirmed |
| `k` | Score string for team B | confirmed |
| `l` | Third score string; appears in tests / innings-3 cases | likely |
| `m` | Additional score string; appears in tests / innings-4 cases | likely |
| `mm` | Man of the match identifier | confirmed |
<!-- | `n` | Display state code | likely | -->
| `n1` | completed 1 else 0 |
<!-- | `o` | Additional state code | uncertain | -->
<!-- | `oi` | Innings order indicator | likely | -->
<!-- | `p` | Additional state flag (appears only on special cases) | uncertain | -->
| `q` | Series id, prefixed with ^ in transport | confirmed |
<!-- | `r` | Auxiliary compressed UI token | uncertain | -->
| `res` | Human-readable result text | confirmed |
<!-- | `s` | Extra score / special-match token | uncertain | -->
<!-- | `t` | Timer / active-state flag | likely | -->
| `ti` | Match start timestamp (epoch ms) | confirmed |
| `v` | Venue id | confirmed |
<!-- | `wp` | Winning pack: winner team id + two player ids + result code | likely | -->

## `iv4Resp.js` key map

| Key | Meaning | Confidence |
|---|---|---|
| `avf` | Availability flags per format (100B / odi / t10 / t20 / test) | confirmed |
| `b` | Broadcast partners / telecast string | confirmed |
| `bs` | Compact numeric summary block | uncertain |
| `dt` | UTC datetime string | confirmed |
| `fo` | Format label | confirmed |
| `hth` | Head-to-head summary string | likely |
| `lt` | Local datetime string | confirmed |
| `m` | Match title / label | likely |
| `ptt` | Encoded team split / points-trend block | uncertain |
| `s` | Series id | confirmed |
| `sb` | Scoreboard subtitle / spare field | uncertain |
| `st` | Status code | likely |
| `t` | Team pairing code | likely |
| `t1f` | Encoded team-1 form / historical fixtures block | likely |
| `t2f` | Encoded team-2 form / historical fixtures block | likely |
| `tb` | Encoded team balance / breakdown matrix | likely |
| `tf` | Team form summary string | likely |
| `tp` | Encoded top-performers / player matrix | likely |
| `tti` | Timer / time-to-start indicator | likely |
| `u` | Venue or pitch code | uncertain |
| `v` | Venue id / venue code | likely |
| `vsp` | Venue/sport preview stats block | likely |
| `wU` | Weather block | confirmed |
| `x` | Encoded lookup key / chart pointer | uncertain |
| `y` | Boolean / phase flag | likely |
| `youtube_metadata` | YouTube live-stream metadata object | confirmed |

## `sv3Resp.js` key map

| Key | Meaning | Confidence |
|---|---|---|
| `A` | Encoded innings / timeline sequence | uncertain |
| `B` | live status of ball | confirmed |
| `F` |  Odds team | uncertain |
| `J` | Score string for third innings (test) | likely |
<!-- | `L` | Encoded sequence block | uncertain | -->
<!-- | `M` | Encoded sequence block | uncertain | -->
| `R` | Odds rate | confirmed |
| `S` | Large encoded chart / ball map payload | confirmed |
| `a` | Encoded teams of match | confirmed |
| `b` | bowler | confirmed |
| `c` | Bowler stats | likely |
<!-- | `ca` | Numeric summary counter | uncertain | -->
| `cb` | Result or wicket token | likely |
<!-- | `ce` | Numeric stage counter | uncertain | -->
| `cl` | Supported language list | confirmed |
<!-- | `d` | Ball summary last over | uncertain | -->
<!-- | `e` | Innings / status code | likely | -->
| `ed` | Event datetime (epoch ms) | confirmed |
| `f` | Format variant flag | likely |
| `fo` | Format label | confirmed |
| `fta` | Format total overs / innings limit | confirmed |
| `g` | Captains names . | confirmed |
| `gen` | Generation / version flag | likely |
| `h` | State flag | uncertain |
| `i` | Encoded innings summary | uncertain |
| `j` | Score string for one side | confirmed |
| `k` | Score string for the other side | confirmed |
| `l` | Encoded score / over progression string | uncertain |
| `la` | Large numeric counter | uncertain |
| `m` | Encoded score / over progression string | uncertain |
| `mm` | Compressed commentary / score snapshot | confirmed |
| `mn` | Match name / short title | confirmed |
| `ms` | Match status value | likely |
| `mt` | Match timestamp | confirmed |
| `n` | Encoded state summary | uncertain |
| `n1` | Priority / ordering flag | likely |
| `o` | Encoded pointer / lookup code | uncertain |
| `oh` | Over-history flag | uncertain |
| `pr` | Projected score / run-rate | uncertain |
| `p` | Encoded player / batting-partner pointer | uncertain |
| `q` | Numeric run-rate / ratio token | uncertain |
| `r` | Recent form / state token | uncertain |
| `rb` | Ball-by-ball breakdown array | confirmed |
| `rf` | Result flag / render flag | likely |
| `s` | Score string / special state token | uncertain |
| `sd` | Scheduled datetime (epoch ms) | confirmed |
| `sf` | Series id | confirmed |
| `speech_names` | Display names for speech / TTS | confirmed |
| `st` | Status code | likely |
| `t` | Encoded team / state progression string | uncertain |
| `tp` | Top performer / player id or metric | uncertain |
| `tti` | Time-to-start indicator | likely |
| `w` | Wicket / result summary string | uncertain |
| `wp` | Winning pack: winner team id + player ids + result code | likely |
| `x` | last wkt, run, ball, score, ball, etc  |
| `y` | last bowler, ball, run, wkt |
| `youtube_metadata` | YouTube live-stream metadata object | confirmed |
| `z` | last to last bowler, ball, run, wkt |

## How the three live payloads fit together

| Payload | Role | Reads from | Writes to / feeds |
|---|---|---|---|
| `liveMatchesResp.js` | match list / home feed | team / series / venue dictionary | match cards, live list |
| `iv4Resp.js` | match summary / analytics block | team / series / venue dictionary, weather, YouTube | header, form tables, broadcast block |
| `sv3Resp.js` | deep scorecard / ball-by-ball block | team / series / venue / player dictionary | scorecard, commentary, charts, speech |

## Comments on uncertain keys

- `liveMatchesResp.js`: keys like `a`, `cb`, `gc`, `o`, `r`, `s`, `l`, `m` look like compressed UI/state tokens. Do not hard-code them into rendering logic until you verify more payloads.
- `iv4Resp.js`: `bs`, `ptt`, `t1f`, `t2f`, `tb`, `tp`, `u`, `x`, and `y` look like compressed analytics blocks. Treat them as opaque transport fields unless you reverse more examples.
- `sv3Resp.js`: `A`, `L`, `M`, `R`, `S`, `a`, `b`, `c`, `d`, `g`, `i`, `l`, `m`, `n`, `o`, `p`, `q`, `r`, `t`, `w`, `x`, `y`, `z` are almost certainly encoded score-chart/commentary payloads. They are useful for rendering, but their exact meaning is not explicit from this sample alone.

## Recommended frontend rule

```text
transport payload (minified ids)
→ global entity mapper
→ IndexedDB / memory cache
→ view-model remapper
→ UI
```

Never let components consume raw keys like `b`, `q`, `v`, `wp`, `mm`, or `t1f` directly.
