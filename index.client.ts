import type { PluginClientContext } from "@getpaseo/plugin/client";

export default function contribute(client: PluginClientContext) {
  // Palette: Eldritch SPEC.md, plus #949ae5 from the Ghostty port's selection text.
  client.addTheme({
    id: "cthulhu",
    name: "Eldritch Cthulhu",
    appearance: "dark",
    colors: {
      background: "#212337",
      foreground: "#ebfafa",
      raised: "#292e42",
      control: "#323449",
      border: "#3b4261",
      accent: "#a48cf2",
      mutedForeground: "#abb4da",
      ring: "#7081d0",
      sidebar: "#171928",
      sidebarHover: "#212337",
      sidebarSelected: "#292e42",
      surface3: "#323449",
      surface4: "#414868",
      foregroundExtraMuted: "#949ae5",
    },
  });
  // Palette: omp eldritch-abyss. Its comment #506299 is under 3:1 on the background,
  // so secondary text and the focus ring reuse Cthulhu's.
  client.addTheme({
    id: "abyss",
    name: "Eldritch Abyss",
    appearance: "dark",
    colors: {
      background: "#171928",
      foreground: "#d8e6e6",
      raised: "#1e2030",
      control: "#252738",
      border: "#353746",
      accent: "#8b75d9",
      mutedForeground: "#abb4da",
      ring: "#7081d0",
      sidebar: "#12141f",
      sidebarHover: "#1e2030",
      sidebarSelected: "#252738",
      surface3: "#252738",
      surface4: "#353746",
      foregroundExtraMuted: "#949ae5",
    },
  });
  // Palette: omp and Ghostty eldritch-dusk. #3a4ea7 is Ghostty's blue #4b65d9
  // darkened to stay above 4.5:1 on the selected sidebar row.
  client.addTheme({
    id: "dusk",
    name: "Eldritch Dusk",
    appearance: "light",
    colors: {
      background: "#f0f3f4",
      foreground: "#1e2029",
      raised: "#e2e6e8",
      control: "#d5d9db",
      border: "#c9cbcd",
      accent: "#754ef6",
      mutedForeground: "#474852",
      ring: "#4b65d9",
      sidebar: "#e2e6e8",
      sidebarHover: "#d5d9db",
      sidebarSelected: "#c9cbcd",
      surface3: "#d5d9db",
      surface4: "#c9cbcd",
      foregroundExtraMuted: "#3a4ea7",
    },
  });
  return () => {};
}
