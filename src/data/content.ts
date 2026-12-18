// Page copy, hand-ported from the Turtle Shell README:
// https://github.com/project-turtle/turtle-shell/blob/main/README.md
// Strings in `bullets` may contain inline HTML (<code>, <kbd>).

export const links = {
  github: "https://github.com/project-turtle/turtle-shell",
  extensions: "https://extensions.turtleos.org",
  features: "https://github.com/project-turtle/turtle-shell/blob/main/docs/features.md",
  building: "https://github.com/project-turtle/turtle-shell#building-and-testing",
  license: "https://github.com/project-turtle/turtle-shell/blob/main/COPYING",
  credits: "https://github.com/project-turtle/turtle-shell#credits--license",
  examples: "https://github.com/project-turtle/turtle-shell/tree/main/examples",
};

export const install = {
  copr: "sudo dnf copr enable rylydou/turtle-shell-nightly -y",
  dnf: "sudo dnf install turtle-shell -y",
  remove: "sudo dnf remove turtle-shell",
};

export type Feature = {
  id: string;
  media: string; // basename in public/media/
  title: string;
  alt: string;
  bullets: string[];
};

export const features: Feature[] = [
  {
    id: "dock",
    media: "dock",
    title: "A dock built for daily work",
    alt: "Dock with window previews and pinned folders",
    bullets: [
      "Hides automatically when windows need the space, and reveals at the bottom edge.",
      "Pin folders like on macOS to open file grids, drag files in or out, and manage drives and trash.",
      "Click an app with several windows for Windows-style live previews grouped by workspace.",
      "Drag any window to the bottom edge to minimize it into its icon with a genie animation.",
    ],
  },
  {
    id: "multi-monitor",
    media: "multi-monitor",
    title: "Better multi-monitor workspaces",
    alt: "Independent workspaces across multiple monitors",
    bullets: [
      "Switch workspaces on one monitor without moving windows on the others.",
      "Unplug a monitor and plug it back in, and its workspaces return intact.",
      "Extra monitors get floating workspace pills at the top, and every screen gets its own live workspace strip.",
      "Drag windows across monitors, or drop them between thumbnails to insert a new workspace.",
    ],
  },
  {
    id: "spotlight",
    media: "spotlight",
    title: "Spotlight for apps, commands, and clipboard",
    alt: "Spotlight search, apps grid, and clipboard history",
    bullets: [
      "Replaces GNOME's full-screen app grid with one fast macOS-style overlay.",
      "Press <kbd>Super</kbd>+<kbd>Space</kbd> to launch apps, jump to Settings pages, or run power commands.",
      "Press <kbd>Super</kbd>+<kbd>A</kbd> or swipe down with three fingers to browse apps by category.",
      "Press <kbd>Super</kbd>+<kbd>V</kbd> for clipboard history with image thumbnails and pinned items.",
    ],
  },
  {
    id: "controls",
    media: "controls",
    title: "Top bar and quick settings you can rearrange",
    alt: "Adaptive top bar and quick settings editor",
    bullets: [
      "The top bar stays transparent over your wallpaper and turns solid black behind maximized windows.",
      "Open Edit Mode to drag controls between the top bar and quick settings, or resize tiles.",
      "Includes tray icons, a built-in Caffeine toggle, and audio device names right above volume sliders.",
      "Bluetooth device cards show battery levels, with per-earbud readings and noise control when BudsLink is installed.",
    ],
  },
  {
    id: "appearance",
    media: "appearance",
    title: "Live blur and wallpaper-matched color",
    alt: "Live blur and wallpaper-tinted shell and apps",
    bullets: [
      "Applies live blur behind the dock, popups, Spotlight, notifications, and the overview.",
      "Extracts colors from your wallpaper to tint the shell and supported apps.",
      "Adjust blur, tint intensity, or pick a custom hue in Turtle Settings with live updates.",
    ],
  },
  {
    id: "windows",
    media: "windows",
    title: "Mac-style window & drag-and-drop behavior",
    alt: "Mac-style window and drag-and-drop behavior",
    bullets: [
      "Optional Bring Forward clicks raise a background window first without pressing buttons inside it.",
      "Drag files out of a background window without bringing it in front of where you want to drop them.",
      "Picture-in-picture videos stay above fullscreen apps and float over the overview.",
      "Shake the cursor to enlarge it, and calibrate touchpad scroll and gesture speed.",
    ],
  },
];

export const replacedExtensions: { replaces: { name: string; url: string; }[]; builtin: string; }[] = [
  { replaces: [{ name: "Dash to Dock", url: "https://extensions.gnome.org/extension/307/dash-to-dock/" }], builtin: "Bottom dock with intellihide, window previews, pinned folders, drives, and trash" },
  { replaces: [{ name: "Blur my Shell", url: "https://extensions.gnome.org/extension/3193/blur-my-shell/" }], builtin: "Live blur behind the dock, Spotlight, popovers, notifications, and overview" },
  { replaces: [{ name: "AppIndicator and KStatusNotifierItem", url: "https://extensions.gnome.org/extension/615/appindicator-support/" }], builtin: "Tray icons in the top bar" },
  { replaces: [{ name: "Clipboard Indicator", url: "https://extensions.gnome.org/extension/779/clipboard-indicator/" }, { name: "Pano", url: "https://extensions.gnome.org/extension/5278/pano/" }], builtin: "Spotlight Clipboard view on Super+V with image previews and pinning" },
  { replaces: [{ name: "Caffeine", url: "https://extensions.gnome.org/extension/517/caffeine/" }], builtin: "Built-in Caffeine control with timer menu and countdown" },
  { replaces: [{ name: "Quick Settings Tweaker", url: "https://extensions.gnome.org/extension/5446/quick-settings-tweaker/" }], builtin: "Edit Mode with drag and drop between top bar and quick settings" },
  { replaces: [{ name: "Bluetooth Battery Meter", url: "https://extensions.gnome.org/extension/6670/bluetooth-battery-meter/" }], builtin: "Device battery cards, top bar battery indicators, and optional BudsLink support" },
  { replaces: [{ name: "PiP on Top", url: "https://extensions.gnome.org/extension/4691/pip-on-top/" }], builtin: "Picture-in-picture layer above fullscreen windows and the overview" },
  { replaces: [{ name: "Compiz Magic Lamp", url: "https://extensions.gnome.org/extension/3740/compiz-alike-magic-lamp-effect/" }], builtin: "Genie minimize animation into the app's dock icon" },
  { replaces: [{ name: "Jiggle", url: "https://extensions.gnome.org/extension/3438/jiggle/" }], builtin: "Shake to find pointer" },
  { replaces: [{ name: "Just Perfection", url: "https://extensions.gnome.org/extension/3843/just-perfection/" }, { name: "Transparent Top Bar", url: "https://extensions.gnome.org/extension/3960/transparent-top-bar-adjustable-transparency/" }], builtin: "Adaptive transparent top bar, hide modes, no Activities button or hot corner" },
  { replaces: [{ name: "NoAnnoyance", url: "https://extensions.gnome.org/extension/2182/noannoyance/" }, { name: "Window Is Ready", url: "https://extensions.gnome.org/extension/1007/window-is-ready-notification-remover/" }], builtin: "Focuses clicked launches directly and bounces the dock icon for background alerts" },
  { replaces: [{ name: "Multi Monitors Add-On", url: "https://extensions.gnome.org/extension/921/multi-monitors-add-on/" }, { name: "Space Bar", url: "https://extensions.gnome.org/extension/5090/space-bar/" }], builtin: "Independent per-monitor workspaces, workspace strips, and floating pills" },
];

export type Rating = "good" | "ok" | "bad";
export type Cell = [Rating, string];

export const comparisonColumns = [
  { icon: "turtle", name: "Turtle Shell" },
  { icon: "gnome", name: "GNOME" },
  { icon: "kde-plasma", name: "KDE Plasma" },
] as const;

export const comparison: { label: string; cells: [Cell, Cell, Cell]; }[] = [
  { label: "Stock funtionality", cells: [["good", "Dock, tray, blur, and clipboard built in"], ["bad", "Most users add extensions for core functionality"], ["ok", "Full-featured, takes tuning"]] },
  { label: "Built-in customization", cells: [["ok", "Layout editor and curated settings"], ["bad", "Relies on extensions and Tweaks"], ["good", "Customize almost every panel and widget"]] },
  { label: "Extensibility", cells: [["bad", "Quick settings and top bar controls API only. No support for GNOME extensions."], ["good", "High, large extension catalog"], ["good", "Widgets, KWin scripts, and themes"]] },
  { label: "Multi-monitor workspaces", cells: [["good", "Independent per monitor"], ["bad", "Primary monitor only or spanned"], ["bad", "Spanned across monitors"]] },
  { label: "Trackpad gestures", cells: [["good", "1:1 workspaces, overview, and Spotlight"], ["good", "1:1 workspaces and overview"], ["ok", "Basic swipe gestures"]] },
  { label: "Visual defaults", cells: [["ok", "Live blur and wallpaper tinting"], ["bad", "Flat dark and light themes"], ["good", "Configurable desktop effects"]] },
  { label: "Distro support", cells: [["ok", "Fedora only for now"], ["good", "All major distros"], ["good", "All major distros"]] },
  { label: "Stability", cells: [["bad", "Unstable nightly and limited testing"], ["good", "Very stable"], ["good", "Very stable"]] },
];
