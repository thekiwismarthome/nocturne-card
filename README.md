# Nocturne Tile & Pill Card

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=thekiwismarthome&repository=nocturne-card&category=plugin)
[![GitHub release](https://img.shields.io/github/v/release/thekiwismarthome/nocturne-card)](https://github.com/thekiwismarthome/nocturne-card/releases)

One Home Assistant card for every glass tile on a dashboard. You pick a **kind** (light, climate, media player, weather, person ...), pick an **entity of that kind**, and set the options. The entity picker only offers entities of the right domain, so a Light card only lists `light.*`.

![Tiles](docs/preview-tiles.png)
![Cards](docs/preview-cards.png)

It is designed for the Nocturne glass themes, but it falls back to your theme's colours, so it still looks fine on any other theme.

## Install

### With HACS (easiest)

1. Click the button at the top of this page, or in HACS open **⋮ → Custom repositories**, paste `https://github.com/thekiwismarthome/nocturne-card` and choose the type **Dashboard**.
2. Search for **Nocturne Tile & Pill Card** and open it.
3. Press **Download**, then reload the page (**Ctrl+Shift+R**).

HACS adds the dashboard resource for you.

### By hand

1. Download `nocturne-card.js` from the [latest release](https://github.com/thekiwismarthome/nocturne-card/releases) into `config/www/`.
2. **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/nocturne-card.js`, type **JavaScript module**.
3. Hard-refresh the browser.

## Add a card

In the dashboard editor choose **Add card → Nocturne Tile & Pill Card**. Pick the **Card kind** first, then the entity. Or use YAML:

```yaml
type: custom:nocturne-card
kind: light
entity: light.lounge
```

## Kinds

| Kind | Entities | What you get |
| --- | --- | --- |
| `light` | `light.*` | Tile with toggle and brightness slider. **Hold** opens a colour wheel popup. `variant: wheel` is a full colour wheel card (`layout: tall` or `wide`). |
| `switch` | `switch.*`, `input_boolean.*`, `valve.*`, `automation.*`, `script.*` | Toggle tile with an accent colour (`accent`, `water`, `air`, `warm`). |
| `fan` | `fan.*` | Icon spins while running, faster at higher speed. Smooth or 3-step speed slider. |
| `cover` | `cover.*` | Open, stop and close buttons, and a position slider if the device supports it. |
| `sensor` | `sensor.*`, `binary_sensor.*`, `input_number.*`, `number.*` | Big temperature with a secondary humidity bar, or a plain value tile. |
| `climate` | `climate.*` | The glass dial with mode and fan menus, +/- and power. `variant: compact` is the small tile. |
| `media` | `media_player.*` | Compact tile with transport and volume. `variant: full` shows a full music player if the separate `nocturne-music-card` resource is installed. See below. |
| `alarm` | `alarm_control_panel.*` | Glows green, amber or red with the alarm state. Optional chips for a lock, door, presence sensor and camera, and arm/disarm buttons. |
| `lock` | `lock.*` | Green when locked, amber when unlocked, with the battery in the label. |
| `vacuum` | `vacuum.*` | Battery ring, status pill, bin state, Start / Pause / Dock. |
| `vehicle` | `sensor.*` (the battery) | Battery ring and bar, range, locked and charging, from extra entities you choose. |
| `plants` | `plant.*` (several) | One row per plant, green when OK, amber when it needs attention. |
| `appliance` | `sensor.*` (several) | Time-remaining sensors for a washer, dryer, dishwasher and so on. |
| `safety` | `binary_sensor.*` (several) | One dot per smoke alarm. The whole card pulses red if any detects smoke. |
| `weather` | `weather.*` | Panels: `hero` (now and today), `hourly`, `daily`, `details`. |
| `camera` | `camera.*` | A still image with a Live badge; tap opens the stream. |
| `clock` | none | A digital or analogue clock for any time zone, with a seconds ring, the date, a next-alarm chip and a timer countdown. See below. |
| `person` | `person.*` | One person: avatar with a presence or phone-battery ring, where they are, distance from home. Layouts `portrait`, `wide`, `photo`. |
| `family` | `person.*`, `device_tracker.*` (several) | A row of avatars and "2 of 4 home". |
| `actions` | `scene.*`, `script.*`, `button.*` (several) | A grid of round buttons. |
| `shortcut` | none | A tile that runs any `tap_action`: go to a view, play a radio station, call a script. Add an `image` for a picture button. |
| `intercom` | none | A tile for the Kiosk Satellite / ESPHome intercom. Set `my_device` to this screen's name (for example `Ella's Assistant`). It turns green with a hang-up button during a call, and tapping it opens a list of the other screens to ring. `variant: list` shows the list inline instead. |
| `menu` | none | A floating menu of pages, in six animated styles. See [Floating menu](#floating-menu). |
| `chores` | none | A progress tile (ring, "2 of 4 done", stars) for one child from [KSH Family Hub](https://github.com/thekiwismarthome/ksh-family-hub). Set `person` to their name. Tapping it opens the Family Hub kids chores screen in a glass dialog. |

Multi-entity kinds take `entities:` (a list). Entries can be a plain entity id or an object with a name and icon:

```yaml
type: custom:nocturne-card
kind: appliance
name: Laundry
entities:
  - entity: sensor.washing_machine_time_remaining
    name: Washer
  - entity: sensor.dryer_time_remaining
    name: Dryer
```

### Options every card has

| Option | What it does |
| --- | --- |
| `name`, `icon` | Override the name and the `mdi:` icon. The editor only offers them where the card shows them (for example, no icon on the weather or camera card, and no name on the slim clock). |
| `tap_action`, `hold_action` | Standard Home Assistant actions: `toggle`, `more-info`, `navigate`, `perform-action`, `url`, `none`. Lights also support `popup`. |
| `image` | A background image URL, for example `/local/robot.png`. Not drawn on the camera, the menu, the full media player or the media Slim and Big styles. |
| `image_opacity` | 0 to 100. |
| `image_fit` | `cover`, `contain` or `width` (uses `image_width`, in %). |
| `image_position` | `center`, `right-bottom`, `left-bottom`, `right-top`, `top`. |
| `image_blur` | Blur in px, 0 to 24, in half pixel steps. |
| `image_fade` | Darken the image so the text stays readable. |
| `show_icon` | `false` takes the icon off the card, for example to leave only your image. Its space stays, so nothing else moves. The card's own tap and hold actions still work. Not on the weather, clock, camera or menu cards; on the climate card only the compact style, on the media card only the classic style, and on the person card only with the icon avatar. |
| `transparent` | `true` removes the card's glass (fill, shadow, shine and blur), so only what is on it shows. Not on the camera, the person photo layout or the full media player. |
| `corners` | Corner roundness, 0 to 50. See [Corners](#corners). |

The visual editor lists only the options that change something with your current choices: pick Icon only, for example, and the slider and switch options go away. The YAML view shows only the ones you changed.

### Related sensors

When you pick the main entity, the editor fills in the sensors that belong to the same device:

| Card | Filled in |
| --- | --- |
| Vacuum | Battery, bin full |
| Vehicle | Range, lock, charging, charge time remaining |
| Lock | Battery |
| Temperature sensor | Humidity |
| Person | Phone battery, address |
| Weather (Now and today) | Feels-like temperature, warnings |

A sensor is only filled in if the device has one that matches. Each box is a searchable list with the device's own entities first, marked ★, and anything you choose yourself is kept. On a card you set up earlier, **Fill in from this device** adds the ones still empty.

### Corners

By default every card has 28px corners. Set a roundness instead and the radius follows the size of the card, so small tiles get tighter corners than big ones. It is a percentage of the card's shorter side, counted up to 150px: at `18`, a 150px tile gets 27px and a 90px tile gets 16px. Artwork inside the media player follows it too.

Set it once for a whole theme:

```yaml
my_theme:
  nc-corners: '18'
```

or on one card, which wins over the theme:

```yaml
corners: 18      # 0 to 50, or fixed for 28px
```

The space between tiles belongs to the dashboard, not the card. A theme can tighten it with Home Assistant's own variables:

```yaml
  ha-view-sections-row-gap: 8px        # between sections, and above the first one
  ha-section-grid-row-gap: 6px         # between cards in a section
  ha-section-grid-column-gap: 6px
  grid-card-gap: 6px                   # inside a grid card

```

### Tile layout (light, switch, fan, shortcut, intercom and chores)

```yaml
type: custom:nocturne-card
kind: light
entity: light.lounge
tile_view: centre        # standard | centre | icon
switch_style: none       # no toggle: tapping the tile already switches it
```

| Option | What it does |
| --- | --- |
| `tile_view: centre` | Icon and name centred, with the slider underneath. A tile narrower than about 125px drops the slider and the second line. |
| `tile_view: icon` | A big icon and the name. The whole tile is the button. Suits 4 or 5 tiles per row. |
| `level_style` | Icon only, light and fan: show the brightness or speed as a `ring`, a `fill` or `none`. |
| `show_name` | `false` hides the name. Works in every layout, and on the other small icon tiles too (cover, sensor, compact climate, lock, vacuum, vehicle, smoke alarms). |
| `tile_bg` | Icon only: `false` removes the glass tile and leaves the icon. |
| `switch_style: none` | Light, switch and fan: no toggle on a standard or centred tile. |

For more than 4 tiles per row, put them in a grid card with `columns: 5`.

### Large icon

For small tiles that need to be read from across the room. The icon in its circle is replaced by a big, see-through one behind the text. It works on light, switch, fan, cover, sensor, shortcut, intercom, chores, compact climate, lock, vacuum, vehicle and smoke alarm tiles (not on wide tiles).

```yaml
icon_style: large        # circle (default) | large
icon_scale: 70           # % of the tile's shorter side, 30 to 120
icon_transparency: 30    # 0 is solid, 90 is barely there
```

The icon keeps its colour and tap action, and the name moves to the bottom of the tile. Add `show_name: false` to hide the name. The battery ring around the vacuum and vehicle icons is not drawn in this style.

### Floating menu

A menu that floats over the dashboard: right of the sidebar, below the header. Add the card to each page that should show it.

```yaml
type: custom:nocturne-card
kind: menu
menu_style: notch        # orb (default) | liquid | pill | dock | notch | bloom
animation: full          # full | light | off
edge: bottom             # bottom | top | left | right
edge_phone: same         # a different edge on screens under 768px wide
items:                   # leave out to show the pages of this dashboard
  - name: Home
    icon: mdi:home
    path: /lovelace/home
  - name: Movie
    icon: mdi:movie-open
    action: { action: perform-action, perform_action: scene.turn_on, target: { entity_id: scene.movie } }
```

| Style | Look |
| --- | --- |
| `orb` | The chosen button lifts out as a glowing ball. |
| `liquid` | A highlight stretches across to the new button. |
| `pill` | The chosen button opens out to show its name. Names are always on. |
| `dock` | Buttons swell under your finger or pointer, and hop when chosen. |
| `notch` | The chosen button rises out of the bar, joined to it by light in its own colour: a `swell` that rises round it, or a `melt`. |
| `bloom` | One round button that fans the others out. It closes by itself after 5 seconds. |

| Option | What it does |
| --- | --- |
| `items` | Buttons: `name`, `icon`, and a `path` or an `action`. Empty: the dashboard's pages (not subviews, first 8). The editor can copy those into the list for you. |
| `animation` | `light` uses short slides, `off` none. Both also drop the glass blur, for slower devices. Off is used when the device asks for reduced motion. |
| `along` | Position along the edge, 0 to 100. |
| `offset` | Gap from the edge in px. |
| `button_size` | 36 to 64 px. Buttons shrink if they would not fit. Bloom stops at 56. |
| `labels` | Show the names (not used by `pill`). |
| `blur` | Glass blur, with full animation. |
| `transparent` | No bar behind the buttons. |
| `notch_look` | Notch only: `swell` (default) or `melt`. |
| `rise` | Notch only: how far the button comes out of the bar. 0 keeps it inside, 100 lifts it clear (default 55). |
| `glow` | Notch only: glow strength, 10 to 100 (default 75). |
| `auto_close`, `close_after` | Bloom only: close when left alone (default `true`), after this many seconds (default 5, up to 30). |
| `make_room` | Leaves space where the card sits, so put it last and the menu will not cover the bottom cards. |

In the card editor and in edit mode the menu is drawn in a box, where a tap shows the animation without leaving the page. A menu on the left or right edge can cover cards on a narrow screen.

### Person card

```yaml
type: custom:nocturne-card
kind: person
entity: person.alex
layout: portrait        # portrait | wide | photo
avatar: photo           # photo | initials | icon
ring: presence          # presence | battery | none
accent: auto            # a colour of their own, or accent | water | warm | good
color: "#ff7ab8"        # optional: any CSS colour
```

The phone battery is found from the person's tracker (`sensor.<tracker>_battery_level`). If your sensor is named differently, set `battery_entity`. Distance from home is worked out from the person's location and `zone.home`. For a street address when they are away, set `geocoded_entity` to a geocoded-location sensor.

### Media player

```yaml
type: custom:nocturne-card
kind: media
entity: media_player.kitchen_tablet
players:                         # which players this card may offer
  - media_player.kitchen_tablet
  - media_player.office_tablet
pinned_player: media_player.office_tablet
start: local                     # local | pinned | last
artwork: blurred                 # off | sharp | soft | blurred
icon_artwork: true               # show the artwork in the top-left button (tile)
spin: true                       # rotate the artwork while playing (tile button and full player)
shuffle: true                    # shuffle and repeat buttons on both layouts
power: auto                      # auto | show | hide
media_view: slim                 # classic | slim | big
shortcut_style: art              # art | names | pill
shortcut_columns: 7              # 4 to 9: chips are this size even if you have fewer
shortcut_wrap: false             # true puts the extra ones on a second row
shortcut_gap: 6                  # px
shortcuts:
  - name: Bedtime songs
    media_type: playlist         # playlist | album | radio | artist | track
    media_id: Bedtime Songs      # optional, the name is used when empty
    image: /local/bedtime.png
  - name: Radio
    media_type: radio
    icon: mdi:radio
```

`power: auto` shows the power switch only when the player says it can be turned on or off.

Shortcuts play through [Music Assistant](https://www.music-assistant.io/) (`music_assistant.play_media`), so they need a Music Assistant player. The one that is playing is highlighted. A player with shortcuts, or in the `slim` or `big` style, takes the height it needs: if the card already has fixed `rows` in its layout settings, set them to auto.

Only the top-left button opens Home Assistant's more-info dialog. Tapping the body of the tile or anything in the full player does nothing extra.

`start: local` starts on the player that belongs to the device showing the dashboard. It reads the device name from [Kiosk Satellite](https://github.com/jxlarrea/kiosk-satellite) (`kioskSatellite.getDeviceInfo().name`) and picks the player in `players` with the same name (for example a tablet called "Kitchen Tablet" matches `media_player.kitchen_tablet`). On any other browser it falls back to `pinned_player`.

### Switch style (light, switch, fan and compact climate tiles)

By default the tile has a small toggle in the top-right corner. Set `switch_style` for a big switch on the bottom edge of the tile instead:

```yaml
type: custom:nocturne-card
kind: light
entity: light.lounge
switch_style: slot       # standard | slot | tab | overlap | none
switch_position: 50      # 0 (left edge) to 100 (right edge)
switch_gap: 6            # px, 0 to 20
switch_softness: 12      # px, 0 to 24
```

| `switch_style` | Look |
| --- | --- |
| `standard` | The corner toggle (default). |
| `slot` | The glass is cut away around the switch, with `switch_gap` px of space all round. |
| `tab` | The glass grows a tab that wraps the lower half of the switch, with `switch_gap` px of margin. |
| `overlap` | No cut. The switch straddles the edge. |
| `none` | No toggle at all. |

![Slot, tab and overlap](docs/preview-switch.png)

On the compact climate tile (`variant: compact`) the icon and name move into a row so the mode buttons still fit above the switch, and the switch glows in the colour of the mode (blue cooling, orange heating).

`switch_position` slides the switch along the bottom edge, from 0 (flush with the left side) to 100 (flush with the right side). A slot at the very edge bites the tile corner away. A tab keeps its margin from the side, so it ends flush with the tile. Near either side the icon and name line up with the switch.

`switch_softness` is the radius, in px, that rounds every corner where the glass meets the switch.

### Square tiles

Small tiles are square by default, so a row of them lines up like a grid whatever the screen width. The dashboard gives the card an automatic height, so the tile's height follows its width. Set `square: false` to go back to the older fixed height (3 rows).

```yaml
type: custom:nocturne-card
kind: light
entity: light.lounge
square: false      # optional: the older, slightly taller tile
```

Applies to the light, switch, fan, cover, sensor, lock, vacuum, vehicle, person (portrait and photo) and compact climate tiles. Wide tiles ignore it. A very narrow square tile has less room, so long names are cut short and the brightness slider sits closer to the switch.

### Clock

A clock needs no entity. Pick `variant: digital` or `variant: analog`.

```yaml
type: custom:nocturne-card
kind: clock
variant: analog          # digital | analog
size: small              # small (square tile) | wide | slim (one-line time and date)
tile_width: 4            # small only: width out of 12. 4 puts three across, 2 to 12
name: Home               # optional label
timezone: Pacific/Auckland   # optional, empty uses yours
hour_format: auto        # auto | 12 | 24 (auto follows your Home Assistant profile)
show_seconds: true
show_date: true
tint: true               # warm by day, cool at night
alarm_entity: sensor.phone_next_alarm
timer_entity: timer.eggs
```

| Option | Face | What it does |
| --- | --- | --- |
| `tile_width` | small | Width in twelfths of a section, 2 to 12 (default 4, three across). The whole face scales with it, and below about 100px only the time or dial and the weather remain. Changing it in the editor replaces any size set on the Layout tab. In a grid or stack card, that card sets the width. |
| `show_seconds` | both | Small seconds after the digital time, or the second hand on the dial. |
| `show_date` | both | The date. On a small analogue dial it sits under the centre. |
| `blink` | digital | Blinking colon. |
| `markers` | analog | `ticks`, `numbers` or `dots`. |
| `ring` | analog | A glowing ring that fills once a minute. |
| `smooth` | analog | A sweeping second hand instead of a ticking one. |
| `tint` | both | Warm amber by day and cool violet at night, from `sun.sun`. A clock set to another `timezone` uses the hour there instead. |
| `weather_entity` | both | A weather entity. Shows an animated icon for this hour with the current temperature under it (beside it on the slim bar). Tap it for more info. The icon follows the hourly forecast, or the entity's state if it has none. |
| `weather_position` | both | `right` (default), `left` or `below` the clock. |
| `weather_layout` | slim bar | `row` (default) puts the icon and temperature side by side, `stacked` puts the temperature under the icon. A narrow bar with the weather at one side shows the short date. |
| `timezone` | both | Any IANA zone, for example `Europe/London`. The zone abbreviation shows on the tile. |
| `alarm_entity` | digital, wide analogue | A sensor whose state is a date and time, for example the next alarm from the Companion app. Shows a chip such as "TUE 7:26 am". Hidden when there is no alarm. |
| `timer_entity` | both | A `timer` entity. A chip counts down while it runs and dims when paused. On a small analogue dial the countdown replaces the date. |

Use several clock cards with different `timezone` values for a world clock. The small clock is square by default.

### Weather

```yaml
type: custom:nocturne-card
kind: weather
entity: weather.home
panel: hero                      # hero | hourly | daily | details
```

The `hero` panel has animated weather icons (spinning sun rays, drifting clouds, falling rain and snow, lightning, fog, wind) that switch to the moon at night using `sun.sun`, and the card is tinted by the condition. Optional `feels_entity` (a feels-like sensor) and `warnings_entity` (a sensor whose state is the number of active warnings) add the feels-like value and a warning chip.

Forecasts come from Home Assistant's own weather forecast subscription, so any weather integration works. Rain radar, tides and weather warnings are not included.

### Intercom and Chores (need another project, for now)

Two kinds are not stand-alone. They are front ends for other projects and show nothing useful without them:

| Kind | Works with, for now | Not supported |
| --- | --- | --- |
| `intercom` | Kiosk Satellite screens that have an intercom (an `esphome.<node>_intercom_call` service and a `sensor.<name>_intercom` sensor per screen). | SIP, Asterisk, phones, doorbells or any other calling system. |
| `chores` | [KSH Family Hub](https://github.com/thekiwismarthome/ksh-family-hub) (its Chores part, and its kids card for the popup). | Other chore apps (ChoreOps, Grocy, Todoist and so on). |

The intercom kind is the card side of the screens calling each other, and is kept separate from the Kiosk Satellite code on purpose: the plan is to point it at an Asterisk / IP calling setup later, so the same tile and call list could ring phones and other extensions as well as screens. That is not built yet.

```yaml
type: custom:nocturne-card
kind: intercom
my_device: Ella's Assistant     # this screen, as its intercom sensor is named
```

```yaml
type: custom:nocturne-card
kind: chores
person: Ella                    # their name in KSH Family Hub, People & guests
```

## Themes

The card reads the Nocturne glass tokens (`--nc-raised`, `--nc-well`, `--nc-ok` and friends) from your theme when they exist, and uses built-in glass defaults when they do not.

## Known limits

- The visual editor is built from Home Assistant's own form controls and has only been tested lightly.
- Weather has four panels. The radar map, tides and warnings from the original dashboard are not included.
- Media `variant: full` needs the separate `nocturne-music-card` resource, which is not published yet. Without it the card shows the compact tile.
- `intercom` only works with Kiosk Satellite screens and `chores` only with KSH Family Hub (see above). Asterisk / IP calling is planned for the intercom, not built.
- Layouts are tuned for the sections dashboard. Masonry works but heights are approximate.

## Development

```bash
npm run build     # joins src/*.js and the CSS into nocturne-card.js (no dependencies)
```

The built `nocturne-card.js` in the repository root is what HACS installs. After a change, run the build and commit both `src/` and `nocturne-card.js`.

## Licence

MIT. See [LICENSE](LICENSE).
