# Eldritch for Paseo

[Eldritch](https://github.com/eldritch-theme/eldritch) app themes for [Paseo](https://paseo.sh):

- **Eldritch Cthulhu** (dark)
- **Eldritch Abyss** (darker, muted)
- **Eldritch Dusk** (light)

## Install

Requires Paseo 0.23.2 or later with plugins enabled.

```bash
paseo plugin install github:edheltzel/paseo-eldritch
```

Then pick a theme in Settings > Appearance.

Code highlighting is a separate Paseo setting and is not changed by these themes.

## Develop

Edit the colors in `index.client.ts`, then:

```bash
npm install
npm run typecheck
paseo plugin install "$PWD"      # first time
paseo plugin reload paseo-eldritch
```
