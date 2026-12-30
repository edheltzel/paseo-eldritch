<p align="center">
  <img src="https://raw.github.com/eldritch-theme/eldritch/master/assets/logo/logo.png" width="150" alt="Eldritch logo" />
</p>

# Eldritch for [Paseo](https://paseo.sh)

> A community-driven theme inspired by Lovecraftian horror, with dark **and** light variants.

For more information, see the main [Eldritch](https://github.com/eldritch-theme/eldritch) theme repository.

## Variants

| Variant | Appearance | Palette basis | Description |
|---------|------------|---------------|-------------|
| **Eldritch Cthulhu** | dark | Cthulhu | The default palette: vibrant accents on the sunken-depths background |
| **Eldritch Abyss** | dark | The Abyss | Darker background with a more muted, desaturated accent |
| **Eldritch Dusk** | light | Dusk | The light version, tuned for legibility on a pale coastal background |

## Showcase

| | |
|:---:|:---:|
| ![Diff view in Eldritch Cthulhu](images/cthulhu-diff.png) | ![Terminal in Eldritch Cthulhu](images/cthulhu-terminal.png) |
| Cthulhu: Diff | Cthulhu: Terminal |
| ![Diff view in Eldritch Abyss](images/abyss-diff.png) | ![Terminal in Eldritch Abyss](images/abyss-terminal.png) |
| Abyss: Diff | Abyss: Terminal |
| ![Diff view in Eldritch Dusk](images/dusk-diff.png) | ![Terminal in Eldritch Dusk](images/dusk-terminal.png) |
| Dusk: Diff | Dusk: Terminal |

Code highlighting is a separate Paseo setting that these themes do not change. The screenshots use the default highlight theme, One.

## Installation

Requires Paseo 0.23.2 or later with plugins enabled.

### From GitHub (Recommended)

1. Install the plugin:

```bash
paseo plugin install github:edheltzel/paseo-eldritch
```

2. Open Settings > Appearance and pick a variant. If Paseo asks, allow the Eldritch plugin.

### Manual Installation

1. Clone this repository
2. From the cloned folder, run `paseo plugin install "$PWD"`
3. Pick a variant in Settings > Appearance

After editing the colors in `index.client.ts`, run `paseo plugin reload paseo-eldritch`.

## Color Palette

Some text colors differ from the source palettes to stay legible (WCAG AA, at least 4.5:1) on every surface below.

| Color | Eldritch Cthulhu | Eldritch Abyss | Eldritch Dusk (light) |
|-------|------------------|----------------|-----------------------|
| Background | ![#212337](https://placehold.co/16x16/212337/212337) `#212337` | ![#171928](https://placehold.co/16x16/171928/171928) `#171928` | ![#f0f3f4](https://placehold.co/16x16/f0f3f4/f0f3f4) `#f0f3f4` |
| Foreground | ![#ebfafa](https://placehold.co/16x16/ebfafa/ebfafa) `#ebfafa` | ![#d8e6e6](https://placehold.co/16x16/d8e6e6/d8e6e6) `#d8e6e6` | ![#1e2029](https://placehold.co/16x16/1e2029/1e2029) `#1e2029` |
| Sidebar | ![#171928](https://placehold.co/16x16/171928/171928) `#171928` | ![#12141f](https://placehold.co/16x16/12141f/12141f) `#12141f` | ![#e2e6e8](https://placehold.co/16x16/e2e6e8/e2e6e8) `#e2e6e8` |
| Cards and composer | ![#292e42](https://placehold.co/16x16/292e42/292e42) `#292e42` | ![#1e2030](https://placehold.co/16x16/1e2030/1e2030) `#1e2030` | ![#e2e6e8](https://placehold.co/16x16/e2e6e8/e2e6e8) `#e2e6e8` |
| Controls | ![#323449](https://placehold.co/16x16/323449/323449) `#323449` | ![#252738](https://placehold.co/16x16/252738/252738) `#252738` | ![#d5d9db](https://placehold.co/16x16/d5d9db/d5d9db) `#d5d9db` |
| Borders | ![#3b4261](https://placehold.co/16x16/3b4261/3b4261) `#3b4261` | ![#353746](https://placehold.co/16x16/353746/353746) `#353746` | ![#c9cbcd](https://placehold.co/16x16/c9cbcd/c9cbcd) `#c9cbcd` |
| Accent | ![#a48cf2](https://placehold.co/16x16/a48cf2/a48cf2) `#a48cf2` | ![#8b75d9](https://placehold.co/16x16/8b75d9/8b75d9) `#8b75d9` | ![#754ef6](https://placehold.co/16x16/754ef6/754ef6) `#754ef6` |
| Secondary text | ![#abb4da](https://placehold.co/16x16/abb4da/abb4da) `#abb4da` | ![#abb4da](https://placehold.co/16x16/abb4da/abb4da) `#abb4da` | ![#474852](https://placehold.co/16x16/474852/474852) `#474852` |
| Tertiary text | ![#949ae5](https://placehold.co/16x16/949ae5/949ae5) `#949ae5` | ![#949ae5](https://placehold.co/16x16/949ae5/949ae5) `#949ae5` | ![#3a4ea7](https://placehold.co/16x16/3a4ea7/3a4ea7) `#3a4ea7` |
| Focus ring | ![#7081d0](https://placehold.co/16x16/7081d0/7081d0) `#7081d0` | ![#7081d0](https://placehold.co/16x16/7081d0/7081d0) `#7081d0` | ![#4b65d9](https://placehold.co/16x16/4b65d9/4b65d9) `#4b65d9` |

## License

[MIT](LICENSE)
