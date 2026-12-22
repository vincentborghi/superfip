// Bilingual FR/EN internationalization module for Super FIP (procedural, no classes).
// Pure ASCII source: French accented characters use \uXXXX Unicode escapes.
(function () {
  const STORAGE_KEY = "superfipLang";
  const DEFAULT_LANG = "fr";
  const SUPPORTED_LANGS = ["fr", "en"];

  const MESSAGES = {
    en: {
      // Header
      "header.guiStyle": "Style",
      "header.guiStyleTitle": "Customize graphic appearance: colors, themes, borders, fonts and synth FX",
      "header.settings": "Settings",
      "header.settingsTitle": "AI & App Settings",
      "header.langGroupAria": "Language",
      "header.switchToFr": "Passer en fran\u00e7ais",
      "header.switchToEn": "Switch to English",

      // GUI Style Synth Tuner
      "tuner.title": "STYLE SYNTH",
      "tuner.live": "LIVE",
      "tuner.surprise": "Surprise",
      "tuner.surpriseTitle": "Generate a random visual style",
      "tuner.reset": "Reset",
      "tuner.resetTitle": "Restore default Classic style",
      "tuner.closeTitle": "Close tuner",
      "tuner.presets": "PRESETS",
      "tuner.favorites": "FAVORITES",
      "tuner.favPlaceholder": "Favorite name...",
      "tuner.favSave": "\u2605 Save",
      "tuner.favSaved": "\u2713 Saved",
      "tuner.favSaveTitle": "Save current Style as a favorite preset",
      "tuner.favEmpty": "No favorites saved yet",
      "tuner.favApplyTitle": "Apply saved style: {name}",
      "tuner.favDeleteTitle": "Delete {name}",
      "tuner.presetApplyTitle": "Apply {name} theme",
      "tuner.custom": "Custom",
      "tuner.customEmptyTitle": "Tweak any color to store a Custom palette",
      "tuner.customRestoreTitle": "Restore your last custom palette",
      "tuner.colorBg": "BG",
      "tuner.colorBgTitle": "Background color (replaces white)",
      "tuner.colorCards": "Cards",
      "tuner.colorCardsTitle": "Card and panel surface color",
      "tuner.colorAccent": "Accent",
      "tuner.colorAccentTitle": "Accent and active button color",
      "tuner.colorText": "Text",
      "tuner.colorTextTitle": "Main text color",
      "tuner.colorBorders": "Borders",
      "tuner.colorBordersTitle": "Section border color",
      "tuner.font": "FONT",
      "tuner.fontSystem": "System Sans",
      "tuner.fontSerif": "Editorial Serif",
      "tuner.fontMono": "Studio Mono",
      "tuner.fontRounded": "Soft Rounded",
      "tuner.fontGeometric": "Geometric",
      "tuner.fontPoster": "Poster Display",
      "tuner.mixer": "MIXER",
      "tuner.mixerHint": "faders + quick reset",
      "tuner.faderFilets": "BORDERS",
      "tuner.faderCorners": "CORNERS",
      "tuner.faderHue": "HUE",
      "tuner.faderJuice": "JUICE",
      "tuner.faderWarp": "WARP",
      "tuner.resetFaderFiletsTitle": "Reset BORDERS to default (2px)",
      "tuner.resetFaderCornersTitle": "Reset CORNERS to default (10px)",
      "tuner.resetFaderHueTitle": "Reset HUE to default (0 deg)",
      "tuner.resetFaderJuiceTitle": "Reset JUICE to default (100%)",
      "tuner.resetFaderWarpTitle": "Reset WARP to default (0)",
      "tuner.crazyFx": "CRAZY FX",
      "tuner.fxCrtTitle": "CRT scanlines and phosphor glow",
      "tuner.fxBoingTitle": "Elastic jelly wobble burst plus bouncy hover and click physics",
      "tuner.fxDiscoTitle": "Animated rainbow trim and accent pulse",
      "tuner.fxGridTitle": "Blueprint synth grid backdrop",
      "tuner.fxPop3dTitle": "Chunky arcade hard drop shadows",
      "tuner.fxNeonTitle": "Electric neon glow on borders, titles and active buttons",
      "tuner.fxGlitchTitle": "Cyberpunk chromatic glitch split and jitter",
      "tuner.fxMatrixTitle": "Animated digital rain backdrop",
      "tuner.fxWaveTitle": "Gentle floating wave motion on cards",
      "tuner.fxInvertTitle": "Invert interface colors (photo negative)",

      // FIP Deck
      "deck.fipWebTitle": "Open current station on Radio France website",
      "deck.hoverPeek": "\u00b7 Hover station to peek",
      "deck.antiRap": "Anti-Rap First Aid",
      "deck.antiRapTooltipHtml": "<strong>Anti-Rap Safety &amp; Strike Scope</strong><br>Monitors the <strong>5 core FIP stations</strong>: Direct, Nouveautes, Sacre Francais, Cultes, and Monde.<br><strong>2/5</strong> Double Bonus &middot; <strong>3/5</strong> Triple &middot; <strong>4/5</strong> Quadruple &middot; <strong>5/5 STRIKE!</strong> (pauses audio).",
      "deck.strikeHelpTitle": "How Anti-Rap Bonus & Strike work",
      "deck.strikeHelpAria": "Strike rules help",
      "deck.strikeHistoryTitle": "View Bonus & Strike history and FIP emails",
      "deck.play": "Play",
      "deck.stop": "Stop",
      "deck.mute": "Mute",
      "deck.unmute": "Unmute",
      "deck.muteTitle": "Mute audio (keep live stream & lyrics running)",
      "deck.unmuteTitle": "Unmute audio",
      "deck.mutedBannerHeading": "MUTED",
      "deck.mutedBannerSub": "Audio is muted \u2014 live track & lyrics keep updating",
      "deck.unmuteCta": "\ud83d\udd0a Unmute",
      "deck.playTitle": "Play or stop radio stream",
      "deck.refreshTitle": "Refresh live song",
      "deck.refreshAria": "Refresh",
      "deck.previewAllHtml": "Preview<br>All",
      "deck.previewAllTitle": "Preview live tracks across all 13 FIP stations",
      "deck.clickToSwitch": "Click to switch",
      "deck.clickToSwitchPlay": "Click to switch & play",
      "deck.clickToSelect": "Click to select",
      "deck.loading": "Loading...",
      "deck.loadingTrack": "Loading track...",
      "deck.checkingLiveTrack": "Checking live track...",
      "deck.unavailableNow": "Unavailable right now",
      "deck.fetchingLive": "Fetching live track...",
      "deck.fetchingFromStation": "Fetching live track from {station}...",
      "deck.stopped": "Stopped",
      "deck.pressPlayToListen": "Press Play to listen",
      "deck.clickRefreshOrWeb": "Click refresh or open FIP website",
      "deck.searchLabel": "Search:",
      "deck.searchTrigger": "Search...",
      "deck.searchTriggerTitle": "Search current track on YouTube, Discogs, Spotify, Wikipedia or Bandcamp",
      "deck.genreDetecting": "Trying to detect genre...",
      "deck.genrePrefix": "Genre:",
      "deck.genreDetected": "Genre detected:",
      "deck.genreUnknown": "Genre unknown",
      "deck.aiNotSet": "AI not set",
      "deck.aiNotSetTip": "Optional: configure AI proxy or Gemini key in Settings",
      "deck.streamQualityTip": "Audio stream: {mode} | Sample rate: {sr} ({channels}) | Bitrate: {bitrate}. Radio France HLS Hi-Fi is fixed quality (no adaptive downshift); fallback to Icecast AAC/MP3 only occurs on fatal stream error.",
      "deck.streamQualityOutputDiff": "Audio output device: {outSr}",
      "deck.streamQualitySrUnknown": "unknown",
      "deck.streamChannelsStereo": "Stereo",
      "deck.streamChannelsMono": "Mono",
      "deck.stationHoverPeekTitle": "Hover to peek current track \u00b7 Click to listen",
      "deck.coreStationTitle": "Core FIP station (Anti-Rap Bonus & Strike) \u00b7 Hover to peek",
      "deck.switched": "Switched",
      "deck.cachedClassification": "Cached classification",
      "deck.checkingStation": "Checking {station}...",
      "deck.unknownTrack": "Unknown Track",

      // Anti-Rap Alerts
      "antirap.dismissTitle": "Dismiss this message",
      "antirap.emailHeading": "\u2709 Ready-to-send complaint email to FIP",
      "antirap.copyEmail": "Copy email",
      "antirap.copied": "Copied!",
      "antirap.openParams": "\u2699 Open Parameters",
      "antirap.notRapBtn": "Not rap (whitelist & revert)",
      "antirap.stopPreview": "Stop preview ({sec}s)",
      "antirap.checkStation": "Check {station} ({sec}s)",
      "antirap.whitelisted": "Whitelisted \"{label}\" as non-rap.",
      "antirap.noKeyAlert": "No AI proxy or personal Gemini key configured. Open Settings to enable Auto-skip Rap.",
      "antirap.detectedStopped": "Rap detected on {station} (\"{track}\", genre: {genre}). Press Play to auto-switch.",
      "antirap.strikeAlert": "STRIKE! ALL {total} core FIP stations are playing rap right now! Audio paused. ({summaries})",
      "antirap.multiSkipAlert": "{tier} - rap on {summaries} -> switched to {safe}.",
      "antirap.singleSkipAlert": "Rap detected on {station} (\"{track}\", genre: {genre}) -> switched to {safe}.",
      "antirap.pausedStrike": "Paused (STRIKE!)",
      "antirap.manualNonRapGenre": "Not rap (manual)",

      // Lyrics Card & Sidebar
      "lyrics.title": "\u266b Lyrics",
      "lyrics.autoLabel": "Auto Search:",
      "lyrics.autoTitle": "When to automatically search lyrics (0 tokens)",
      "lyrics.modeChanson": "Chanson only",
      "lyrics.modeAlways": "Always",
      "lyrics.dockLeft": "Left",
      "lyrics.dockLeftTitle": "Dock lyrics as left sidebar",
      "lyrics.dockRight": "Right",
      "lyrics.dockRightTitle": "Dock lyrics as right sidebar",
      "lyrics.dockInline": "Inline",
      "lyrics.dockInlineTitle": "Return lyrics inline",
      "lyrics.layoutGroupAria": "Lyrics display layout",
      "lyrics.poppedOutBadge": "Detached",
      "lyrics.popOutActiveTitle": "Lyrics are open in a separate window (click to bring to front)",
      "lyrics.collapseTitle": "Show or hide lyrics",
      "lyrics.noTrackLoaded": "No track loaded",
      "lyrics.pressPlaySuperFip": "Press Play on Super FIP",
      "lyrics.notLoadedTrack": "Lyrics not loaded for the current track.",
      "lyrics.waitingTrack": "Waiting for track from Super FIP...",
      "lyrics.syncLabel": "Sync:",
      "lyrics.syncTitle": "Adjust lyrics timing relative to radio stream",
      "lyrics.offsetMinus3Title": "Delay lyrics by 3 seconds",
      "lyrics.offsetMinus1Title": "Delay lyrics by 1 second",
      "lyrics.offsetResetTitle": "Click to reset sync offset to 0s",
      "lyrics.offsetPlus1Title": "Advance lyrics by 1 second",
      "lyrics.offsetPlus3Title": "Advance lyrics by 3 seconds",
      "lyrics.autoSync": "Auto-Sync",
      "lyrics.autoSyncTitle": "Automatic non-AI sync: HLS stream clock, station offset memory, acoustic intro detection and vocal envelope alignment",
      "lyrics.syncStatusOff": "Off",
      "lyrics.syncStatusManual": "Manual",
      "lyrics.syncStatusHls": "HLS {delay}",
      "lyrics.syncStatusStream": "Stream {delay}",
      "lyrics.syncStatusMemo": "{clock} \u00b7 Memo {adj}",
      "lyrics.syncStatusIntro": "{clock} \u00b7 Intro {adj}",
      "lyrics.syncStatusVocal": "{clock} \u00b7 Vocal {adj}",
      "lyrics.syncStatusListening": "{clock} \u00b7 Listening...",
      "lyrics.syncStatusTipManual": "Manual calibration active (stream clock {clock} still compensating network delay). Click 0s to re-enable auto-sync.",
      "lyrics.syncStatusTipOff": "Auto-Sync disabled: using raw system clock.",
      "lyrics.resetBiasBtn": "Bias {bias}",
      "lyrics.resetBiasTitle": "Learned stream bias for this station: {bias} ({n} track(s): {manual} manual, {auto} auto). Click to reset.",
      "lyrics.syncStatusBiasTip": "Station bias: {bias} ({n} track(s))",
      "lyrics.instrumentalTip": "Instrumental passage (~{sec}s)",
      "lyrics.speedLabel": "Speed:",
      "lyrics.speedTitle": "Adjust lyrics scroll speed or click lines as they are sung to auto-calibrate",
      "lyrics.speedMinusTitle": "Slow down lyrics by 2%",
      "lyrics.speedResetTitle": "Click to reset speed to 100% and clear calibration points",
      "lyrics.speedPlusTitle": "Speed up lyrics by 2%",
      "lyrics.tapToSync": "\ud83c\udfaf Tap line to sync",
      "lyrics.tapToSyncTitle": "Tap-to-sync: click lines as they are sung to calibrate offset and speed",
      "lyrics.ptsSingular": "1 pt",
      "lyrics.ptsPlural": "{n} pts",
      "lyrics.autoScroll": "Auto-scroll",
      "lyrics.translateTitle": "Translate lyrics side-by-side (1 cached Gemini call per song)",
      "lyrics.targetLangAria": "Translation target language",
      "lyrics.targetFrTitle": "Translate to French",
      "lyrics.targetEnTitle": "Translate to English",
      "lyrics.altLyrics": "\u21bb Alt lyrics",
      "lyrics.altLyricsTitle": "Find alternate lyrics versions from LRCLIB & lyrics.ovh (0 tokens)",
      "lyrics.pinCopy": "\ud83d\udccc Pin Copy",
      "lyrics.pinCopyTitle": "Duplicate these lyrics into a separate pinned window (main Lyrics stays synced)",
      "lyrics.findPlaceholder": "Find in lyrics...",
      "lyrics.findPrevTitle": "Previous match (Shift+Enter)",
      "lyrics.findNextTitle": "Next match (Enter)",
      "lyrics.findClearTitle": "Clear search (Esc)",
      "lyrics.pinnedCopy": "\u2713 Pinned copy",
      "lyrics.popOut": "Pop out",
      "lyrics.popOutTitle": "Open live-synced lyrics in a side window",
      "lyrics.searching": "Searching...",
      "lyrics.searchingProviders": "Searching LRCLIB & lyrics.ovh (0 tokens)...",
      "lyrics.notFound": "Not found",
      "lyrics.notFoundDetail": "Not found on LRCLIB or lyrics.ovh (also tried without artist name).",
      "lyrics.searchGoogle": "Search on Google \u2197",
      "lyrics.searchGoogleShort": "Search Google \u2197",
      "lyrics.searchNow": "Search lyrics now",
      "lyrics.chansonOnlyHint": "Auto-search is set to Chanson only for this genre.",
      "lyrics.checkingNewTrack": "Checking new track...",
      "lyrics.altSearching": "Searching alternate lyrics versions...",
      "lyrics.altVersionsFound": "Alternate versions ({count}) - click to switch",
      "lyrics.altNoneFound": "No alternate versions found",
      "lyrics.altSynced": "Synced",
      "lyrics.altText": "Text",
      "lyrics.altLines": "{count} lines",
      "lyrics.altBy": "by {artist}",
      "lyrics.otherArtist": "other artist",
      "lyrics.splitterTitle": "Drag to resize panels (double-click to reset)",
      "lyrics.splitterAria": "Resize lyrics sidebar",
      "lyrics.sidebarAria": "Lyrics sidebar",

      // Pop-out lyrics window
      "pop.heading": "Lyrics",
      "pop.pageTitle": "Super FIP Lyrics",
      "pop.waitingTrack": "Waiting for track...",
      "pop.waitingFipLive": "Waiting for lyrics from FIP Live...",
      "pop.noLyricsLoaded": "No lyrics currently loaded.",
      "pop.pinnedTitle": "Pinned Lyrics",
      "pop.pinnedBadge": "\ud83d\udccc Pinned copy",
      "pop.pinnedUnavailable": "Pinned lyrics snapshot is no longer available.",
      "pop.savedSnapshot": "Saved snapshot",
      "pop.copy": "\ud83d\udccb Copy",
      "pop.copied": "\u2713 Copied!",
      "pop.copyFailed": "Copy failed",
      "pop.copyTitle": "Copy lyrics to clipboard",
      "pop.emailLyrics": "\u2709 Email lyrics",
      "pop.emailTitle": "Open your email app with track info and lyrics (original and translated if available)",
      "pop.mailOpened": "\u2713 Mail opened",
      "pop.mailOpenedCopied": "\u2713 Mail opened (full copied)",
      "pop.dockLeftTitle": "Dock lyrics as left sidebar in main window",
      "pop.dockRightTitle": "Dock lyrics as right sidebar in main window",
      "pop.dockInline": "Inline",
      "pop.dockInlineTitle": "Return lyrics inline inside main window",
      "pop.dockLeft": "Left",
      "pop.dockRight": "Right",
      "pop.popupBlocked": "Pop-up was blocked by your browser. Please allow pop-ups for this site.",
      "pop.altBtn": "\ud83d\udd04 Alt lyrics",
      "pop.altBtnTitle": "Find alternate lyrics versions (searched by the main window)",
      "pop.pinBtnTitle": "Duplicate these lyrics into a separate pinned window (this window stays synced)",
      "pop.truncNotice": "\n\n[Truncated for email link limit - full lyrics copied to clipboard, press Ctrl+V]",

      // Music Library
      "lib.title": "\u2605 Music Library",
      "lib.savedPill": "Saved to Library!",
      "lib.collapseTitle": "Collapse or expand Music Library",
      "lib.rating": "Rating",
      "lib.tags": "Tags",
      "lib.tagsPlaceholder": "e.g. jazz, funk, chill",
      "lib.genre": "Genre",
      "lib.genrePlaceholder": "Auto-detected...",
      "lib.notes": "Notes",
      "lib.notesPlaceholder": "Optional notes...",
      "lib.addToLibrary": "+ Add to Library",
      "lib.savedTracks": "Saved Tracks",
      "lib.popOut": "Pop out",
      "lib.popOutTitle": "Open Saved Tracks in a separate window",
      "lib.popOutActiveTitle": "Saved Tracks are open in a separate window (click to bring to front)",
      "lib.poppedOutBadge": "Detached",
      "lib.dockBack": "Dock back",
      "lib.dockBackTitle": "Close this window and open Saved Tracks inside main window",
      "lib.toggleSavedTitle": "Show or hide saved tracks",
      "lib.popPageTitle": "Super FIP - Saved Tracks",
      "lib.popHeading": "\u2605 Saved Tracks",
      "lib.addManual": "+ Add Manual",
      "lib.data": "Data",
      "lib.exportJson": "Export JSON",
      "lib.exportCsv": "Export CSV",
      "lib.importJson": "Import JSON...",
      "lib.searchPlaceholder": "Search title, artist, tag, notes...",
      "lib.filterOriginTitle": "Filter by Origin",
      "lib.allOrigins": "All Origins",
      "lib.originManual": "Manual",
      "lib.originWeb": "Web",
      "lib.originRadio": "Radio",
      "lib.filterRatingTitle": "Filter by Rating",
      "lib.allStars": "All Stars",
      "lib.starsOnly5": "\u2605 5 only",
      "lib.filterTagTitle": "Filter by Tag",
      "lib.allTags": "All Tags",
      "lib.emptyMsg": "No tracks saved yet or no match for search criteria.",
      "lib.addedPrefix": "Added: {date}",
      "lib.modPrefix": "(Mod: {date})",
      "lib.edit": "Edit",
      "lib.editTitle": "Edit track",
      "lib.del": "Del",
      "lib.delTitle": "Delete track",
      "lib.confirmRemove": "Remove \"{title}\" from library?",
      "lib.importComplete": "Import complete! Added {count} new track(s).",
      "lib.importError": "Error parsing JSON file: {error}",
      "lib.invalidJsonFormat": "Invalid format: expected JSON array of tracks.",

      // Play History
      "hist.title": "\ud83d\udd51 History",
      "hist.collapseTitle": "Show or hide play history",
      "hist.filterPlaceholder": "Filter title, artist, genre, station...",
      "hist.withLyrics": "With lyrics",
      "hist.clear": "Clear",
      "hist.clearTitle": "Clear play history",
      "hist.emptyNoTracks": "No tracks played yet.",
      "hist.emptyNoMatch": "No history entries match your filter.",
      "hist.untitled": "Untitled",
      "hist.genreDash": "Genre: -",
      "hist.lyricsCached": "\u266a Lyrics cached",
      "hist.noLyrics": "No lyrics",
      "hist.lyricsNotChecked": "Lyrics not checked",
      "hist.translated": "Translated",
      "hist.pinCached": "\ud83d\udccc Pin",
      "hist.pinFetch": "\ud83d\udd0d Pin",
      "hist.pinCachedTitle": "Open Pinned Copy of cached lyrics",
      "hist.pinFetchTitle": "Search lyrics now and open Pinned Copy",

      // Track Modal
      "modal.trackDetails": "Track Details",
      "modal.editTrack": "Edit Track",
      "modal.addNewTrack": "Add New Track",
      "modal.titleReq": "Title *",
      "modal.artistReq": "Artist *",
      "modal.album": "Album",
      "modal.year": "Year",
      "modal.origin": "Origin",
      "modal.originPlaceholder": "e.g. FIP, Manual, Vinyl, Spotify",
      "modal.rating": "Rating",
      "modal.tags": "Tags",
      "modal.tagsPlaceholder": "jazz, 70s, favorite",
      "modal.notes": "Notes",
      "modal.notesPlaceholder": "Heard on radio, recommended by...",
      "modal.cancel": "Cancel",
      "modal.saveTrack": "Save Track",
      "modal.titleArtistRequired": "Title and Artist are required.",
      "modal.closeAria": "Close",

      // Settings Modal
      "settings.title": "\u2699 Settings",
      "settings.aiFeatures": "AI Features (Anti-Rap & Lyrics Translation)",
      "settings.optional": "Optional",
      "settings.personalKey": "Personal Gemini Key",
      "settings.personalKeyPlaceholder": "Optional: AIzaSy... (stored locally)",
      "settings.save": "Save",
      "settings.saved": "Saved!",
      "settings.getFreeKey": "Get free API key on Google AI Studio \u2192",
      "settings.sharedProxy": "Shared Proxy URL",
      "settings.proxyCustomActive": "Using custom proxy override.",
      "settings.proxyDefaultActive": "Default built-in proxy active: {url}",
      "settings.proxyNone": "No shared proxy configured yet.",
      "settings.proxyBadUrl": "URL must start with https:// or http://",
      "settings.statusPersonal": "Personal Key Active",
      "settings.statusShared": "Shared Proxy Active",
      "settings.statusOptional": "Optional / Not Set",
      "settings.freeNoticeHtml": "Radio streaming (13 FIP stations, HLS Hi-Fi), Hover Peek, synced lyrics, Style Synth, and your local Library work with <strong>no key or proxy</strong>. If a personal Gemini key is set, it is used directly from your browser; otherwise the shared Cloudflare Worker proxy is used when configured.",
      "settings.onStartup": "On Startup",
      "settings.startupPreviewAll": "Last station + 12-station mosaic (default)",
      "settings.startupPromptLast": "Last station only (load mosaic on demand)",
      "settings.guiStyleTitle": "Super FIP Style",
      "settings.guiStyleDesc": "Live colors, presets, thick borders, mixer faders and wild FX.",
      "settings.openGuiStyle": "Open Style",
      "settings.close": "Close",

      // Danger Zone Modal
      "danger.title": "\ud83e\udd22 Highway to the Danger Zone",
      "danger.body1Html": "You are about to enter <strong>FIP Hip-Hop</strong>, where Anti-Rap First Aid is, let's say, <em>professionally challenged</em>.",
      "danger.body2": "Keep it armed and it will spot rap here and bail you out to a core FIP station (a nice way to test it!), or disarm it just for this visit (it re-arms when you leave).",
      "danger.cancelBtn": "\ud83c\udfc3 Nope, save my ears! (Cancel)",
      "danger.keepBtn": "\ud83d\udee1 Enter with Anti-Rap armed",
      "danger.disarmBtn": "\ud83d\ude08 Disarm this time",
      "danger.confirmFallback": "Welcome to the Danger Zone! Keep Anti-Rap armed? (Cancel = disarm for this time)",

      // Anti-Rap Disable Confirmation Modal
      "antiRapOff.title": "\u26a0\ufe0f Disable Anti-Rap First Aid?",
      "antiRapOff.body1Html": "You are about to drop the <strong>Anti-Rap shield</strong>. Your eardrums will be left completely defenseless against surprise bars and wild auto-tune.",
      "antiRapOff.body2": "Without protection, Super FIP will not auto-rescue you to a safe station or track Bonus/Strike events (it will re-arm on next launch).",
      "antiRapOff.cancelBtn": "\ud83d\udee1 Oops, keep my ears safe! (Cancel)",
      "antiRapOff.confirmBtn": "\ud83d\ude08 Yes, I live dangerously (Disable)",
      "antiRapOff.confirmFallback": "Are you sure you want to disable the Anti-Rap shield and leave your eardrums defenseless?",

      // Preview All Modal
      "preview.title": "\ud83d\udcfb Preview All \u2014 13 FIP stations",
      "preview.refresh": "\u21bb Refresh",
      "preview.refreshTitle": "Refresh all 13 stations",
      "preview.clickAny": "Click any station to switch and start listening.",
      "preview.loadingAll": "Loading {count} of {total} stations... click any card to play.",
      "preview.liveAll": "Live on all 13 FIP stations - click any card to play.",
      "preview.cardLoading": "Loading live track...",
      "preview.cardUnavailable": "Unavailable right now",
      "preview.badgePlaying": "Playing",
      "preview.badgeSelected": "Selected",
      "preview.showOnStartup": "Show all 13 stations mosaic on startup",
      "preview.close": "Close",

      // Startup Modal
      "startup.title": "\ud83d\udcfb Welcome back to Super FIP",
      "startup.lastPlayed": "Last played",
      "startup.checkingPlaying": "Checking what is playing...",
      "startup.playLast": "\u25b6 Play Last Station",
      "startup.expandMosaic": "\u229e Show live mosaic of all 13 stations",
      "startup.liveMosaic": "Live on all 13 FIP stations \u2014 click any card to play",
      "startup.dismiss": "Dismiss",

      // Strike Help Modal
      "strikeHelp.title": "\ud83c\udfb3 How Anti-Rap Bonus & Strike Work",
      "strikeHelp.introHtml": "When <strong>Anti-Rap First Aid</strong> is ON, Super FIP checks the current genre and automatically skips to the next safe core station if rap is detected.",
      "strikeHelp.scopeHeading": "Scope: 5 Core FIP Stations Only",
      "strikeHelp.scopeDesc": "Only these 5 generalist/eclectic stations count toward Bonus & Strike (the 8 specialized genre stations like Rock, Jazz, Metal, Reggae, etc. are excluded):",
      "strikeHelp.tiersHeading": "Scoring Tiers (Simultaneous Rap)",
      "strikeHelp.doubleDesc": "Switches to safe station + drafts FIP email",
      "strikeHelp.tripleDesc": "Switches to safe station + drafts FIP email",
      "strikeHelp.quadDesc": "Last safe refuge! Drafts FIP email",
      "strikeHelp.strikeDesc": "All 5 playing rap \u2014 pauses audio + drafts email",
      "strikeHelp.footerHtml": "Every Double, Triple, Quadruple Bonus and Strike is saved locally in the <strong>Strike History</strong> with its ready-to-copy email for FIP.",
      "strikeHelp.openHistory": "\ud83c\udfb3 Open Strike History",

      // Strike & Blocked Rap History Modal
      "strikeHist.title": "\ud83e\udd22 Anti-Rap & Strike Hall of Shame",
      "strikeHist.statBlocked": "Blocked",
      "strikeHist.statUnblocked": "Unblocked",
      "strikeHist.statStrikes": "Bonus / Strikes",
      "strikeHist.byStation": "By station",
      "strikeHist.clearConfirmTitle": "\u26a0\ufe0f Clear Anti-Rap & Strike history?",
      "strikeHist.clearConfirmBody": "This will permanently erase {blocked} recorded rap track(s) and {strikes} Bonus/Strike event(s) (including drafted FIP emails) from local history. Your manually whitelisted tracks remain safe.",
      "strikeHist.clearConfirmYes": "Yes, clear all",
      "strikeHist.clearConfirmCancel": "Cancel",
      "strikeHist.strikesSection": "\ud83c\udfb3 Bonus & Strikes",
      "strikeHist.rulesBtn": "? Rules",
      "strikeHist.rulesTitle": "Read Strike rules",
      "strikeHist.clear": "Clear",
      "strikeHist.clearTitle": "Clear Strike history",
      "strikeHist.empty": "\u2728 No Bonus or Strike recorded yet \u2014 lucky ears!",
      "strikeHist.badgeTooltip": "Rap tracks blocked: {active} | Bonus & Strikes: {strikes} (click for details & copy)",
      "strikeHist.badgeTooltipWithUnblocked": "Rap tracks blocked: {active} (+{unblocked} manually unblocked) | Bonus & Strikes: {strikes} (click for details & copy)",
      "strikeHist.blockedCount": "Rap tracks blocked: {active}",
      "strikeHist.blockedCountWithUnblocked": "Rap tracks blocked: {active} ({unblocked} manually unblocked)",
      "strikeHist.noneYet": "None yet.",
      "strikeHist.showUnblocked": "Show unblocked ({count})",
      "strikeHist.hideDetails": "Hide details",
      "strikeHist.showDetails": "Show details",
      "strikeHist.copyAll": "Copy all",
      "strikeHist.copied": "\u2713 Copied!",
      "strikeHist.copyFailed": "Copy failed",
      "strikeHist.allUnblockedHidden": "All recorded tracks were manually unblocked (currently hidden).",
      "strikeHist.unknownTime": "unknown time",
      "strikeHist.unblockedManual": "Unblocked manually",
      "strikeHist.unblockedManualAt": "Unblocked manually ({date})",
      "strikeHist.copy": "Copy",
      "strikeHist.copyTitle": "Copy this blocked track record",
      "strikeHist.notRapBtn": "Not rap",
      "strikeHist.notRapTitle": "Mark this track as not rap (permanently whitelist it for Anti-Rap)",
      "strikeHist.forgetBtn": "Forget",
      "strikeHist.forgetStrikeTitle": "Remove this Bonus/Strike event from history",
      "strikeHist.forgetEntryTitle": "Forget this entry from history",
      "strikeHist.unblockedShort": "Unblocked",
      "strikeHist.showEmail": "\u2709 Show FIP email",
      "strikeHist.hideEmail": "Hide email",
      "strikeHist.switchedTo": "Switched to: {station}",
      "strikeHist.readyEmail": "Ready-to-copy email for FIP",
      "strikeHist.copyEmail": "Copy email"
    },

    fr: {
      // Header
      "header.guiStyle": "Style",
      "header.guiStyleTitle": "Personnaliser l\u2019apparence : couleurs, th\u00e8mes, bordures, polices et effets synth\u00e9",
      "header.settings": "R\u00e9glages",
      "header.settingsTitle": "Param\u00e8tres IA et application",
      "header.langGroupAria": "Langue",
      "header.switchToFr": "Passer en fran\u00e7ais",
      "header.switchToEn": "Switch to English",

      // GUI Style Synth Tuner
      "tuner.title": "SYNTH\u00c9 STYLE",
      "tuner.live": "DIRECT",
      "tuner.surprise": "Surprise",
      "tuner.surpriseTitle": "G\u00e9n\u00e9rer un style visuel al\u00e9atoire",
      "tuner.reset": "R\u00e9initialiser",
      "tuner.resetTitle": "Restaurer le style Classic par d\u00e9faut",
      "tuner.closeTitle": "Fermer le panneau",
      "tuner.presets": "PR\u00c9R\u00c9GLAGES",
      "tuner.favorites": "FAVORIS",
      "tuner.favPlaceholder": "Nom du favori...",
      "tuner.favSave": "\u2605 Sauver",
      "tuner.favSaved": "\u2713 Sauv\u00e9",
      "tuner.favSaveTitle": "Enregistrer le Style actuel comme favori",
      "tuner.favEmpty": "Aucun favori enregistr\u00e9",
      "tuner.favApplyTitle": "Appliquer le style enregistr\u00e9 : {name}",
      "tuner.favDeleteTitle": "Supprimer {name}",
      "tuner.presetApplyTitle": "Appliquer le th\u00e8me {name}",
      "tuner.custom": "Perso",
      "tuner.customEmptyTitle": "Modifiez une couleur pour m\u00e9moriser une palette perso",
      "tuner.customRestoreTitle": "Restaurer votre derni\u00e8re palette perso",
      "tuner.colorBg": "Fond",
      "tuner.colorBgTitle": "Couleur de fond (remplace le blanc)",
      "tuner.colorCards": "Cartes",
      "tuner.colorCardsTitle": "Couleur de surface des cartes et panneaux",
      "tuner.colorAccent": "Accent",
      "tuner.colorAccentTitle": "Couleur d\u2019accent et des boutons actifs",
      "tuner.colorText": "Texte",
      "tuner.colorTextTitle": "Couleur principale du texte",
      "tuner.colorBorders": "Bordures",
      "tuner.colorBordersTitle": "Couleur des bordures de section",
      "tuner.font": "POLICE",
      "tuner.fontSystem": "Sans syst\u00e8me",
      "tuner.fontSerif": "Serif \u00e9ditorial",
      "tuner.fontMono": "Mono studio",
      "tuner.fontRounded": "Arrondie douce",
      "tuner.fontGeometric": "G\u00e9om\u00e9trique",
      "tuner.fontPoster": "Affiche display",
      "tuner.mixer": "MIXEUR",
      "tuner.mixerHint": "faders + remise \u00e0 z\u00e9ro",
      "tuner.faderFilets": "FILETS",
      "tuner.faderCorners": "COINS",
      "tuner.faderHue": "TEINTE",
      "tuner.faderJuice": "SATUR.",
      "tuner.faderWarp": "INCLIN.",
      "tuner.resetFaderFiletsTitle": "Remettre FILETS par d\u00e9faut (2px)",
      "tuner.resetFaderCornersTitle": "Remettre COINS par d\u00e9faut (10px)",
      "tuner.resetFaderHueTitle": "Remettre TEINTE par d\u00e9faut (0 deg)",
      "tuner.resetFaderJuiceTitle": "Remettre SATUR. par d\u00e9faut (100%)",
      "tuner.resetFaderWarpTitle": "Remettre INCLIN. par d\u00e9faut (0)",
      "tuner.crazyFx": "EFFETS FOUS",
      "tuner.fxCrtTitle": "Lignes CRT et lueur phosphore",
      "tuner.fxBoingTitle": "Effet gel\u00e9e \u00e9lastique au survol et au clic",
      "tuner.fxDiscoTitle": "Bordures arc-en-ciel anim\u00e9es et pulsation d\u2019accent",
      "tuner.fxGridTitle": "Arri\u00e8re-plan grille synth\u00e9",
      "tuner.fxPop3dTitle": "Ombres port\u00e9es arcade bien marqu\u00e9es",
      "tuner.fxNeonTitle": "Lueur n\u00e9on \u00e9lectrique sur les bordures, titres et boutons actifs",
      "tuner.fxGlitchTitle": "Glitch chromatique cyberpunk et tremblement",
      "tuner.fxMatrixTitle": "Pluie num\u00e9rique anim\u00e9e en arri\u00e8re-plan",
      "tuner.fxWaveTitle": "L\u00e9ger mouvement de vague sur les cartes",
      "tuner.fxInvertTitle": "Inverser les couleurs de l\u2019interface (n\u00e9gatif photo)",

      // FIP Deck
      "deck.fipWebTitle": "Ouvrir la station actuelle sur le site Radio France",
      "deck.hoverPeek": "\u00b7 Survoler une station pour apercevoir",
      "deck.antiRap": "Secours Anti-Rap",
      "deck.antiRapTooltipHtml": "<strong>Port\u00e9e du Secours Anti-Rap &amp; Strike</strong><br>Surveille les <strong>5 stations FIP principales</strong> : Direct, Nouveautes, Sacre Francais, Cultes et Monde.<br><strong>2/5</strong> Double Bonus &middot; <strong>3/5</strong> Triple &middot; <strong>4/5</strong> Quadruple &middot; <strong>5/5 STRIKE !</strong> (met l\u2019audio en pause).",
      "deck.strikeHelpTitle": "Comment fonctionnent les Bonus & Strike Anti-Rap",
      "deck.strikeHelpAria": "Aide sur les r\u00e8gles Strike",
      "deck.strikeHistoryTitle": "Voir l\u2019historique des titres bloqu\u00e9s, Bonus & Strikes et les e-mails FIP",
      "deck.play": "Lire",
      "deck.stop": "Stop",
      "deck.mute": "Muet",
      "deck.unmute": "Unmute",
      "deck.muteTitle": "Couper le son (le flux et les paroles continuent)",
      "deck.unmuteTitle": "R\u00e9tablir le son",
      "deck.mutedBannerHeading": "SON COUP\u00c9 (MUTED)",
      "deck.mutedBannerSub": "Le son est coup\u00e9 \u2014 le titre et les paroles continuent",
      "deck.unmuteCta": "\ud83d\udd0a Unmute",
      "deck.playTitle": "Lancer ou arr\u00eater le flux radio",
      "deck.refreshTitle": "Actualiser le titre en direct",
      "deck.refreshAria": "Actualiser",
      "deck.previewAllHtml": "Aper\u00e7u<br>Global",
      "deck.previewAllTitle": "Voir les titres en direct sur les 13 stations FIP",
      "deck.clickToSwitch": "Cliquer pour changer",
      "deck.clickToSwitchPlay": "Cliquer pour \u00e9couter",
      "deck.clickToSelect": "Cliquer pour choisir",
      "deck.loading": "Chargement...",
      "deck.loadingTrack": "Chargement du titre...",
      "deck.checkingLiveTrack": "V\u00e9rification du titre en direct...",
      "deck.unavailableNow": "Indisponible pour le moment",
      "deck.fetchingLive": "R\u00e9cup\u00e9ration du titre en direct...",
      "deck.fetchingFromStation": "R\u00e9cup\u00e9ration du titre sur {station}...",
      "deck.stopped": "Arr\u00eat\u00e9",
      "deck.pressPlayToListen": "Appuyez sur Lire pour \u00e9couter",
      "deck.clickRefreshOrWeb": "Cliquez sur Actualiser ou ouvrez le site FIP",
      "deck.searchLabel": "Recherche :",
      "deck.searchTrigger": "Rechercher...",
      "deck.searchTriggerTitle": "Rechercher le morceau sur YouTube, Discogs, Spotify, Wikipedia ou Bandcamp",
      "deck.genreDetecting": "D\u00e9tection du genre en cours...",
      "deck.genrePrefix": "Genre :",
      "deck.genreDetected": "Genre d\u00e9tect\u00e9 :",
      "deck.genreUnknown": "Genre inconnu",
      "deck.aiNotSet": "IA non configur\u00e9e",
      "deck.aiNotSetTip": "Optionnel : configurez le proxy IA ou une cl\u00e9 Gemini dans R\u00e9glages",
      "deck.streamQualityTip": "Flux audio : {mode} | \u00c9chantillonnage : {sr} ({channels}) | D\u00e9bit : {bitrate}. Le flux HLS Hi-Fi Radio France est \u00e0 qualit\u00e9 fixe (pas de baisse adaptative) ; un repli Icecast AAC/MP3 n'a lieu qu'en cas d'erreur fatale du flux.",
      "deck.streamQualityOutputDiff": "Sortie audio syst\u00e8me : {outSr}",
      "deck.streamQualitySrUnknown": "inconnu",
      "deck.streamChannelsStereo": "St\u00e9r\u00e9o",
      "deck.streamChannelsMono": "Mono",
      "deck.stationHoverPeekTitle": "Survoler pour voir le titre en cours \u00b7 Cliquer pour \u00e9couter",
      "deck.coreStationTitle": "Station FIP principale (Bonus & Strike Anti-Rap) \u00b7 Survoler pour aper\u00e7u",
      "deck.switched": "Bascul\u00e9",
      "deck.cachedClassification": "Classification en cache",
      "deck.checkingStation": "V\u00e9rification de {station}...",
      "deck.unknownTrack": "Titre inconnu",

      // Anti-Rap Alerts
      "antirap.dismissTitle": "Fermer ce message",
      "antirap.emailHeading": "\u2709 E-mail de r\u00e9clamation pr\u00eat \u00e0 envoyer \u00e0 FIP",
      "antirap.copyEmail": "Copier l\u2019e-mail",
      "antirap.copied": "Copi\u00e9 !",
      "antirap.openParams": "\u2699 Ouvrir les R\u00e9glages",
      "antirap.notRapBtn": "Pas du rap (autoriser et revenir)",
      "antirap.stopPreview": "Arr\u00eater l\u2019aper\u00e7u ({sec}s)",
      "antirap.checkStation": "V\u00e9rifier {station} ({sec}s)",
      "antirap.whitelisted": "\"{label}\" ajout\u00e9 \u00e0 la liste blanche (non-rap).",
      "antirap.noKeyAlert": "Aucun proxy IA ni cl\u00e9 Gemini personnelle configur\u00e9e. Ouvrez les R\u00e9glages pour activer le saut auto du rap.",
      "antirap.detectedStopped": "Rap d\u00e9tect\u00e9 sur {station} (\"{track}\", genre : {genre}). Appuyez sur Lire pour basculer automatiquement.",
      "antirap.strikeAlert": "STRIKE ! LES {total} stations FIP principales diffusent du rap en m\u00eame temps ! Audio mis en pause. ({summaries})",
      "antirap.multiSkipAlert": "{tier} - rap sur {summaries} -> bascul\u00e9 vers {safe}.",
      "antirap.singleSkipAlert": "Rap d\u00e9tect\u00e9 sur {station} (\"{track}\", genre : {genre}) -> bascul\u00e9 vers {safe}.",
      "antirap.pausedStrike": "Pause (STRIKE !)",
      "antirap.manualNonRapGenre": "Pas du rap (manuel)",

      // Lyrics Card & Sidebar
      "lyrics.title": "\u266b Paroles",
      "lyrics.autoLabel": "Recherche Auto :",
      "lyrics.autoTitle": "Quand rechercher automatiquement les paroles (0 token)",
      "lyrics.modeChanson": "Chanson seulement",
      "lyrics.modeAlways": "Toujours",
      "lyrics.dockLeft": "Gauche",
      "lyrics.dockLeftTitle": "Ancrer les paroles \u00e0 gauche",
      "lyrics.dockRight": "Droite",
      "lyrics.dockRightTitle": "Ancrer les paroles \u00e0 droite",
      "lyrics.dockInline": "Int\u00e9gr\u00e9",
      "lyrics.dockInlineTitle": "Remettre les paroles dans la colonne principale",
      "lyrics.layoutGroupAria": "Disposition des paroles",
      "lyrics.poppedOutBadge": "D\u00e9tach\u00e9",
      "lyrics.popOutActiveTitle": "Paroles ouvertes dans une fen\u00eatre s\u00e9par\u00e9e (cliquer pour afficher)",
      "lyrics.collapseTitle": "Afficher ou masquer les paroles",
      "lyrics.noTrackLoaded": "Aucun titre charg\u00e9",
      "lyrics.pressPlaySuperFip": "Appuyez sur Lire dans Super FIP",
      "lyrics.notLoadedTrack": "Paroles non charg\u00e9es pour le titre actuel.",
      "lyrics.waitingTrack": "En attente d\u2019un titre depuis Super FIP...",
      "lyrics.syncLabel": "Synchro :",
      "lyrics.syncTitle": "Ajuster le d\u00e9calage des paroles par rapport au flux radio",
      "lyrics.offsetMinus3Title": "Retarder les paroles de 3 secondes",
      "lyrics.offsetMinus1Title": "Retarder les paroles de 1 seconde",
      "lyrics.offsetResetTitle": "Cliquer pour remettre le d\u00e9calage \u00e0 0s",
      "lyrics.offsetPlus1Title": "Avancer les paroles de 1 seconde",
      "lyrics.offsetPlus3Title": "Avancer les paroles de 3 secondes",
      "lyrics.autoSync": "Auto-Sync",
      "lyrics.autoSyncTitle": "Synchronisation automatique sans IA : horloge du flux HLS, m\u00e9moire de station, d\u00e9tection acoustique d'intro et alignement vocal",
      "lyrics.syncStatusOff": "Off",
      "lyrics.syncStatusManual": "Manuel",
      "lyrics.syncStatusHls": "HLS {delay}",
      "lyrics.syncStatusStream": "Flux {delay}",
      "lyrics.syncStatusMemo": "{clock} \u00b7 M\u00e9mo {adj}",
      "lyrics.syncStatusIntro": "{clock} \u00b7 Intro {adj}",
      "lyrics.syncStatusVocal": "{clock} \u00b7 Voix {adj}",
      "lyrics.syncStatusListening": "{clock} \u00b7 \u00c9coute...",
      "lyrics.syncStatusTipManual": "Calibrage manuel actif (l'horloge du flux {clock} compense toujours la latence r\u00e9seau). Cliquez 0s pour r\u00e9activer l'auto-sync.",
      "lyrics.syncStatusTipOff": "Auto-Sync d\u00e9sactiv\u00e9 : utilise l'horloge syst\u00e8me brute.",
      "lyrics.resetBiasBtn": "Biais {bias}",
      "lyrics.resetBiasTitle": "Biais m\u00e9moris\u00e9 pour cette station : {bias} ({n} titre(s) : {manual} manuel, {auto} auto). Cliquer pour r\u00e9initialiser.",
      "lyrics.syncStatusBiasTip": "Biais station : {bias} ({n} titre(s))",
      "lyrics.instrumentalTip": "Passage instrumental (~{sec} s)",
      "lyrics.speedLabel": "Vitesse :",
      "lyrics.speedTitle": "Ajuster la vitesse de d\u00e9filement ou cliquer sur les lignes chant\u00e9es pour calibrer",
      "lyrics.speedMinusTitle": "Ralentir les paroles de 2 %",
      "lyrics.speedResetTitle": "Cliquer pour remettre la vitesse \u00e0 100 % et effacer les points",
      "lyrics.speedPlusTitle": "Acc\u00e9l\u00e9rer les paroles de 2 %",
      "lyrics.tapToSync": "\ud83c\udfaf Cliquer pour synchro",
      "lyrics.tapToSyncTitle": "Synchro au clic : cliquez sur les lignes quand elles sont chant\u00e9es pour calibrer d\u00e9calage et vitesse",
      "lyrics.ptsSingular": "1 pt",
      "lyrics.ptsPlural": "{n} pts",
      "lyrics.autoScroll": "D\u00e9filement auto",
      "lyrics.translateTitle": "Traduire les paroles c\u00f4te \u00e0 c\u00f4te (1 appel Gemini mis en cache par titre)",
      "lyrics.targetLangAria": "Langue cible de traduction",
      "lyrics.targetFrTitle": "Traduire en fran\u00e7ais",
      "lyrics.targetEnTitle": "Traduire en anglais",
      "lyrics.altLyrics": "\u21bb Autres paroles",
      "lyrics.altLyricsTitle": "Chercher d\u2019autres versions sur LRCLIB et lyrics.ovh (0 token)",
      "lyrics.pinCopy": "\ud83d\udccc \u00c9pingler",
      "lyrics.pinCopyTitle": "Dupliquer ces paroles dans une fen\u00eatre \u00e9pingl\u00e9e s\u00e9par\u00e9e (le panneau principal reste synchronis\u00e9)",
      "lyrics.findPlaceholder": "Chercher dans les paroles...",
      "lyrics.findPrevTitle": "Occurrence pr\u00e9c\u00e9dente (Maj+Entr\u00e9e)",
      "lyrics.findNextTitle": "Occurrence suivante (Entr\u00e9e)",
      "lyrics.findClearTitle": "Effacer la recherche (\u00c9chap)",
      "lyrics.pinnedCopy": "\u2713 Copie \u00e9pingl\u00e9e",
      "lyrics.popOut": "D\u00e9tacher",
      "lyrics.popOutTitle": "Ouvrir les paroles synchronis\u00e9es dans une fen\u00eatre s\u00e9par\u00e9e",
      "lyrics.searching": "Recherche...",
      "lyrics.searchingProviders": "Recherche sur LRCLIB et lyrics.ovh (0 token)...",
      "lyrics.notFound": "Introuvable",
      "lyrics.notFoundDetail": "Introuvable sur LRCLIB ou lyrics.ovh (essay\u00e9 aussi sans le nom d\u2019artiste).",
      "lyrics.searchGoogle": "Chercher sur Google \u2197",
      "lyrics.searchGoogleShort": "Google \u2197",
      "lyrics.searchNow": "Chercher les paroles",
      "lyrics.chansonOnlyHint": "La recherche auto est r\u00e9gl\u00e9e sur Chanson seulement pour ce genre.",
      "lyrics.checkingNewTrack": "V\u00e9rification du nouveau titre...",
      "lyrics.altSearching": "Recherche d\u2019autres versions de paroles...",
      "lyrics.altVersionsFound": "Autres versions ({count}) - cliquer pour changer",
      "lyrics.altNoneFound": "Aucune autre version trouv\u00e9e",
      "lyrics.altSynced": "Synchro",
      "lyrics.altText": "Texte",
      "lyrics.altLines": "{count} lignes",
      "lyrics.altBy": "par {artist}",
      "lyrics.otherArtist": "autre artiste",
      "lyrics.splitterTitle": "Glisser pour redimensionner les panneaux (double-clic pour r\u00e9initialiser)",
      "lyrics.splitterAria": "Redimensionner la barre lat\u00e9rale des paroles",
      "lyrics.sidebarAria": "Barre lat\u00e9rale des paroles",

      // Pop-out lyrics window
      "pop.heading": "Paroles",
      "pop.pageTitle": "Paroles Super FIP",
      "pop.waitingTrack": "En attente d\u2019un titre...",
      "pop.waitingFipLive": "En attente des paroles depuis FIP Live...",
      "pop.noLyricsLoaded": "Aucune parole charg\u00e9e actuellement.",
      "pop.pinnedTitle": "Paroles \u00e9pingl\u00e9es",
      "pop.pinnedBadge": "\ud83d\udccc Copie \u00e9pingl\u00e9e",
      "pop.pinnedUnavailable": "Cet instantan\u00e9 de paroles \u00e9pingl\u00e9es n\u2019est plus disponible.",
      "pop.savedSnapshot": "Instantan\u00e9 sauv\u00e9",
      "pop.copy": "\ud83d\udccb Copier",
      "pop.copied": "\u2713 Copi\u00e9 !",
      "pop.copyFailed": "\u00c9chec copie",
      "pop.copyTitle": "Copier les paroles dans le presse-papiers",
      "pop.emailLyrics": "\u2709 Envoyer par e-mail",
      "pop.emailTitle": "Ouvrir votre messagerie avec les infos du titre et les paroles",
      "pop.mailOpened": "\u2713 E-mail ouvert",
      "pop.mailOpenedCopied": "\u2713 E-mail ouvert (texte copi\u00e9)",
      "pop.dockLeftTitle": "Ancrer les paroles \u00e0 gauche dans la fen\u00eatre principale",
      "pop.dockRightTitle": "Ancrer les paroles \u00e0 droite dans la fen\u00eatre principale",
      "pop.dockInline": "Int\u00e9grer",
      "pop.dockInlineTitle": "R\u00e9int\u00e9grer les paroles dans la fen\u00eatre principale",
      "pop.dockLeft": "Gauche",
      "pop.dockRight": "Droite",
      "pop.popupBlocked": "La fen\u00eatre d\u00e9tach\u00e9e a \u00e9t\u00e9 bloqu\u00e9e par le navigateur. Veuillez autoriser les pop-ups pour ce site.",
      "pop.altBtn": "\ud83d\udd04 Autres paroles",
      "pop.altBtnTitle": "Chercher d\u2019autres versions (recherch\u00e9es par la fen\u00eatre principale)",
      "pop.pinBtnTitle": "Dupliquer ces paroles dans une fen\u00eatre \u00e9pingl\u00e9e (celle-ci reste synchronis\u00e9e)",
      "pop.truncNotice": "\n\n[Tronqu\u00e9 pour la limite du lien mail - paroles compl\u00e8tes copi\u00e9es dans le presse-papiers, faites Ctrl+V]",

      // Music Library
      "lib.title": "\u2605 Biblioth\u00e8que musicale",
      "lib.savedPill": "Enregistr\u00e9 !",
      "lib.collapseTitle": "R\u00e9duire ou d\u00e9velopper la Biblioth\u00e8que musicale",
      "lib.rating": "Note",
      "lib.tags": "Tags",
      "lib.tagsPlaceholder": "ex. jazz, funk, chill",
      "lib.genre": "Genre",
      "lib.genrePlaceholder": "D\u00e9tect\u00e9 automatiquement...",
      "lib.notes": "Notes",
      "lib.notesPlaceholder": "Notes optionnelles...",
      "lib.addToLibrary": "+ Ajouter \u00e0 la biblioth\u00e8que",
      "lib.savedTracks": "Titres enregistr\u00e9s",
      "lib.popOut": "D\u00e9tacher",
      "lib.popOutTitle": "Ouvrir les titres enregistr\u00e9s dans une fen\u00eatre s\u00e9par\u00e9e",
      "lib.popOutActiveTitle": "Titres enregistr\u00e9s ouverts dans une fen\u00eatre s\u00e9par\u00e9e (cliquer pour afficher)",
      "lib.poppedOutBadge": "D\u00e9tach\u00e9",
      "lib.dockBack": "R\u00e9int\u00e9grer",
      "lib.dockBackTitle": "Fermer cette fen\u00eatre et ouvrir les titres enregistr\u00e9s dans la fen\u00eatre principale",
      "lib.toggleSavedTitle": "Afficher ou masquer les titres enregistr\u00e9s",
      "lib.popPageTitle": "Super FIP - Titres enregistr\u00e9s",
      "lib.popHeading": "\u2605 Titres enregistr\u00e9s",
      "lib.addManual": "+ Ajout manuel",
      "lib.data": "Donn\u00e9es",
      "lib.exportJson": "Exporter JSON",
      "lib.exportCsv": "Exporter CSV",
      "lib.importJson": "Importer JSON...",
      "lib.searchPlaceholder": "Chercher titre, artiste, tag, notes...",
      "lib.filterOriginTitle": "Filtrer par origine",
      "lib.allOrigins": "Toutes origines",
      "lib.originManual": "Manuel",
      "lib.originWeb": "Web",
      "lib.originRadio": "Radio",
      "lib.filterRatingTitle": "Filtrer par note",
      "lib.allStars": "Toutes notes",
      "lib.starsOnly5": "\u2605 5 seulement",
      "lib.filterTagTitle": "Filtrer par tag",
      "lib.allTags": "Tous les tags",
      "lib.emptyMsg": "Aucun titre enregistr\u00e9 ou aucun r\u00e9sultat pour cette recherche.",
      "lib.addedPrefix": "Ajout\u00e9 : {date}",
      "lib.modPrefix": "(Mod : {date})",
      "lib.edit": "Modif.",
      "lib.editTitle": "Modifier le titre",
      "lib.del": "Suppr.",
      "lib.delTitle": "Supprimer le titre",
      "lib.confirmRemove": "Retirer \"{title}\" de la biblioth\u00e8que ?",
      "lib.importComplete": "Import termin\u00e9 ! {count} nouveau(x) titre(s) ajout\u00e9(s).",
      "lib.importError": "Erreur de lecture du fichier JSON : {error}",
      "lib.invalidJsonFormat": "Format invalide : un tableau JSON de titres est attendu.",

      // Play History
      "hist.title": "\ud83d\udd51 Historique",
      "hist.collapseTitle": "Afficher ou masquer l\u2019historique de lecture",
      "hist.filterPlaceholder": "Filtrer titre, artiste, genre, station...",
      "hist.withLyrics": "Avec paroles",
      "hist.clear": "Effacer",
      "hist.clearTitle": "Effacer l\u2019historique de lecture",
      "hist.emptyNoTracks": "Aucun titre \u00e9cout\u00e9 pour le moment.",
      "hist.emptyNoMatch": "Aucune entr\u00e9e ne correspond \u00e0 votre filtre.",
      "hist.untitled": "Sans titre",
      "hist.genreDash": "Genre : -",
      "hist.lyricsCached": "\u266a Paroles en cache",
      "hist.noLyrics": "Sans paroles",
      "hist.lyricsNotChecked": "Paroles non v\u00e9rifi\u00e9es",
      "hist.translated": "Traduit",
      "hist.pinCached": "\ud83d\udccc \u00c9pingler",
      "hist.pinFetch": "\ud83d\udd0d \u00c9pingler",
      "hist.pinCachedTitle": "Ouvrir une copie \u00e9pingl\u00e9e des paroles en cache",
      "hist.pinFetchTitle": "Chercher les paroles maintenant et ouvrir une copie \u00e9pingl\u00e9e",

      // Track Modal
      "modal.trackDetails": "D\u00e9tails du titre",
      "modal.editTrack": "Modifier le titre",
      "modal.addNewTrack": "Ajouter un nouveau titre",
      "modal.titleReq": "Titre *",
      "modal.artistReq": "Artiste *",
      "modal.album": "Album",
      "modal.year": "Ann\u00e9e",
      "modal.origin": "Origine",
      "modal.originPlaceholder": "ex. FIP, Manuel, Vinyle, Spotify",
      "modal.rating": "Note",
      "modal.tags": "Tags",
      "modal.tagsPlaceholder": "jazz, 70s, favori",
      "modal.notes": "Notes",
      "modal.notesPlaceholder": "Entendu \u00e0 la radio, conseill\u00e9 par...",
      "modal.cancel": "Annuler",
      "modal.saveTrack": "Enregistrer",
      "modal.titleArtistRequired": "Le titre et l\u2019artiste sont obligatoires.",
      "modal.closeAria": "Fermer",

      // Settings Modal
      "settings.title": "\u2699 R\u00e9glages",
      "settings.aiFeatures": "Fonctions IA (Anti-Rap et traduction des paroles)",
      "settings.optional": "Optionnel",
      "settings.personalKey": "Cl\u00e9 Gemini personnelle",
      "settings.personalKeyPlaceholder": "Optionnel : AIzaSy... (stock\u00e9e localement)",
      "settings.save": "Enregistrer",
      "settings.saved": "Enregistr\u00e9 !",
      "settings.getFreeKey": "Obtenir une cl\u00e9 API gratuite sur Google AI Studio \u2192",
      "settings.sharedProxy": "URL du proxy partag\u00e9",
      "settings.proxyCustomActive": "Proxy personnalis\u00e9 actif.",
      "settings.proxyDefaultActive": "Proxy int\u00e9gr\u00e9 par d\u00e9faut actif : {url}",
      "settings.proxyNone": "Aucun proxy partag\u00e9 configur\u00e9 pour le moment.",
      "settings.proxyBadUrl": "L\u2019URL doit commencer par https:// ou http://",
      "settings.statusPersonal": "Cl\u00e9 personnelle active",
      "settings.statusShared": "Proxy partag\u00e9 actif",
      "settings.statusOptional": "Optionnel / non d\u00e9fini",
      "settings.freeNoticeHtml": "La radio (13 stations FIP, HLS Hi-Fi), l\u2019aper\u00e7u au survol, les paroles synchronis\u00e9es, le Synth\u00e9 Style et votre biblioth\u00e8que locale fonctionnent <strong>sans cl\u00e9 ni proxy</strong>. Si une cl\u00e9 Gemini personnelle est renseign\u00e9e, elle est utilis\u00e9e directement depuis votre navigateur ; sinon le proxy Cloudflare Worker partag\u00e9 est utilis\u00e9 s\u2019il est configur\u00e9.",
      "settings.onStartup": "Au d\u00e9marrage",
      "settings.startupPreviewAll": "Derni\u00e8re station + mosa\u00efque des 13 stations (par d\u00e9faut)",
      "settings.startupPromptLast": "Derni\u00e8re station uniquement (mosa\u00efque \u00e0 la demande)",
      "settings.guiStyleTitle": "Style de Super FIP",
      "settings.guiStyleDesc": "Couleurs en direct, pr\u00e9r\u00e9glages, bordures \u00e9paisses, mixeur et effets fous.",
      "settings.openGuiStyle": "Ouvrir Style",
      "settings.close": "Fermer",

      // Danger Zone Modal
      "danger.title": "\ud83e\udd22 Highway to the Danger Zone",
      "danger.body1Html": "Vous entrez sur <strong>FIP Hip-Hop</strong>, l\u00e0 o\u00f9 le Secours Anti-Rap est, disons, <em>s\u00e9rieusement mis \u00e0 l\u2019\u00e9preuve</em>.",
      "danger.body2": "Gardez-le arm\u00e9 pour qu\u2019il rep\u00e8re le rap ici et vous exfiltre vers une station FIP principale (pratique pour tester !), ou d\u00e9sarmez-le juste pour cette visite (il se r\u00e9arme d\u00e8s que vous quittez).",
      "danger.cancelBtn": "\ud83c\udfc3 Non merci, sauvez mes oreilles ! (Annuler)",
      "danger.keepBtn": "\ud83d\udee1 Entrer avec Anti-Rap arm\u00e9",
      "danger.disarmBtn": "\ud83d\ude08 D\u00e9sarmer cette fois",
      "danger.confirmFallback": "Bienvenue dans la Zone de Danger ! Garder l\u2019Anti-Rap arm\u00e9 ? (Annuler = d\u00e9sarmer pour cette visite)",

      // Anti-Rap Disable Confirmation Modal
      "antiRapOff.title": "\u26a0\ufe0f D\u00e9sactiver le Secours Anti-Rap ?",
      "antiRapOff.body1Html": "Vous \u00eates sur le point de couper le <strong>bouclier Anti-Rap</strong>. Vos tympans seront livr\u00e9s \u00e0 eux-m\u00eames face aux flows non sollicit\u00e9s et \u00e0 l\u2019auto-tune sauvage.",
      "antiRapOff.body2": "Sans protection, aucun changement automatique de station ni comptage de Bonus/Strike ne pourra vous secourir (la protection se r\u00e9armera au prochain lancement).",
      "antiRapOff.cancelBtn": "\ud83d\udee1 Oups, gardez le bouclier actif ! (Annuler)",
      "antiRapOff.confirmBtn": "\ud83d\ude08 Oui, je vis dangereusement (D\u00e9sactiver)",
      "antiRapOff.confirmFallback": "Voulez-vous vraiment couper le bouclier Anti-Rap et livrer vos tympans \u00e0 eux-m\u00eames ?",

      // Preview All Modal
      "preview.title": "\ud83d\udcfb Aper\u00e7u Global \u2014 13 stations FIP",
      "preview.refresh": "\u21bb Actualiser",
      "preview.refreshTitle": "Actualiser les 13 stations",
      "preview.clickAny": "Cliquez sur une station pour basculer et lancer l\u2019\u00e9coute.",
      "preview.loadingAll": "Chargement de {count} sur {total} stations... cliquez sur une carte pour \u00e9couter.",
      "preview.liveAll": "En direct sur les 13 stations FIP - cliquez sur une carte pour \u00e9couter.",
      "preview.cardLoading": "Chargement du titre en direct...",
      "preview.cardUnavailable": "Indisponible pour le moment",
      "preview.badgePlaying": "En cours",
      "preview.badgeSelected": "Choisie",
      "preview.showOnStartup": "Afficher la mosa\u00efque des 13 stations au d\u00e9marrage",
      "preview.close": "Fermer",

      // Startup Modal
      "startup.title": "\ud83d\udcfb Bon retour sur Super FIP",
      "startup.lastPlayed": "Derni\u00e8re \u00e9coute",
      "startup.checkingPlaying": "V\u00e9rification du titre en cours...",
      "startup.playLast": "\u25b6 \u00c9couter la derni\u00e8re station",
      "startup.expandMosaic": "\u229e Afficher la mosa\u00efque des 13 stations",
      "startup.liveMosaic": "En direct sur les 13 stations FIP \u2014 cliquez sur une carte pour \u00e9couter",
      "startup.dismiss": "Fermer",

      // Strike Help Modal
      "strikeHelp.title": "\ud83c\udfb3 Comment fonctionnent Bonus & Strike Anti-Rap",
      "strikeHelp.introHtml": "Quand le <strong>Secours Anti-Rap</strong> est activ\u00e9, Super FIP v\u00e9rifie le genre en cours et passe automatiquement \u00e0 la prochaine station principale sans rap.",
      "strikeHelp.scopeHeading": "P\u00e9rim\u00e8tre : les 5 stations FIP principales",
      "strikeHelp.scopeDesc": "Seules ces 5 stations g\u00e9n\u00e9ralistes/\u00e9clectiques comptent pour les Bonus & Strikes (les 8 stations th\u00e9matiques comme Rock, Jazz, Metal, Reggae, etc. sont exclues) :",
      "strikeHelp.tiersHeading": "Paliers (rap simultan\u00e9)",
      "strikeHelp.doubleDesc": "Bascule vers une station s\u00fbre + brouillon d\u2019e-mail FIP",
      "strikeHelp.tripleDesc": "Bascule vers une station s\u00fbre + brouillon d\u2019e-mail FIP",
      "strikeHelp.quadDesc": "Dernier refuge ! Brouillon d\u2019e-mail FIP",
      "strikeHelp.strikeDesc": "Les 5 diffusent du rap \u2014 pause audio + brouillon d\u2019e-mail",
      "strikeHelp.footerHtml": "Chaque Double, Triple, Quadruple Bonus et Strike est enregistr\u00e9 localement dans l\u2019<strong>Historique Strike</strong> avec son e-mail pr\u00eat \u00e0 copier pour FIP.",
      "strikeHelp.openHistory": "\ud83c\udfb3 Ouvrir l\u2019historique Strike",

      // Strike & Blocked Rap History Modal
      "strikeHist.title": "\ud83e\udd22 Hall of Shame Anti-Rap & Strikes",
      "strikeHist.statBlocked": "Bloqu\u00e9s",
      "strikeHist.statUnblocked": "D\u00e9bloqu\u00e9s",
      "strikeHist.statStrikes": "Bonus / Strikes",
      "strikeHist.byStation": "Par station",
      "strikeHist.clearConfirmTitle": "\u26a0\ufe0f Effacer l\u2019historique Anti-Rap & Strikes ?",
      "strikeHist.clearConfirmBody": "Cela va effacer d\u00e9finitivement {blocked} titre(s) rap enregistr\u00e9(s) et {strikes} \u00e9v\u00e9nement(s) Bonus/Strike (ainsi que leurs e-mails FIP) de l\u2019historique local. Vos titres autoris\u00e9s en liste blanche restent conserv\u00e9s.",
      "strikeHist.clearConfirmYes": "Oui, tout effacer",
      "strikeHist.clearConfirmCancel": "Annuler",
      "strikeHist.strikesSection": "\ud83c\udfb3 Bonus & Strikes",
      "strikeHist.rulesBtn": "? R\u00e8gles",
      "strikeHist.rulesTitle": "Lire les r\u00e8gles Strike",
      "strikeHist.clear": "Effacer",
      "strikeHist.clearTitle": "Effacer l\u2019historique Strike",
      "strikeHist.empty": "\u2728 Aucun Bonus ni Strike enregistr\u00e9 \u2014 vos oreilles sont sauves !",
      "strikeHist.badgeTooltip": "Titres rap bloqu\u00e9s : {active} | Bonus & Strikes : {strikes} (cliquer pour d\u00e9tails et copie)",
      "strikeHist.badgeTooltipWithUnblocked": "Titres rap bloqu\u00e9s : {active} (+{unblocked} d\u00e9bloqu\u00e9(s) manuellement) | Bonus & Strikes : {strikes} (cliquer pour d\u00e9tails et copie)",
      "strikeHist.blockedCount": "Titres rap bloqu\u00e9s : {active}",
      "strikeHist.blockedCountWithUnblocked": "Titres rap bloqu\u00e9s : {active} ({unblocked} d\u00e9bloqu\u00e9(s) manuellement)",
      "strikeHist.noneYet": "Aucun pour le moment.",
      "strikeHist.showUnblocked": "Afficher d\u00e9bloqu\u00e9(s) ({count})",
      "strikeHist.hideDetails": "Masquer d\u00e9tails",
      "strikeHist.showDetails": "Voir d\u00e9tails",
      "strikeHist.copyAll": "Tout copier",
      "strikeHist.copied": "\u2713 Copi\u00e9 !",
      "strikeHist.copyFailed": "\u00c9chec",
      "strikeHist.allUnblockedHidden": "Tous les titres enregistr\u00e9s ont \u00e9t\u00e9 d\u00e9bloqu\u00e9s manuellement (actuellement masqu\u00e9s).",
      "strikeHist.unknownTime": "heure inconnue",
      "strikeHist.unblockedManual": "D\u00e9bloqu\u00e9 manuellement",
      "strikeHist.unblockedManualAt": "D\u00e9bloqu\u00e9 manuellement ({date})",
      "strikeHist.copy": "Copier",
      "strikeHist.copyTitle": "Copier cette entr\u00e9e",
      "strikeHist.notRapBtn": "Pas du rap",
      "strikeHist.notRapTitle": "Indiquer que ce morceau n'est pas du rap (l'autoriser d\u00e9finitivement pour l'Anti-Rap)",
      "strikeHist.forgetBtn": "Oublier",
      "strikeHist.forgetStrikeTitle": "Supprimer ce Bonus/Strike de l'historique",
      "strikeHist.forgetEntryTitle": "Oublier cette entr\u00e9e de l'historique",
      "strikeHist.unblockedShort": "D\u00e9bloqu\u00e9",
      "strikeHist.showEmail": "\u2709 Voir e-mail FIP",
      "strikeHist.hideEmail": "Masquer e-mail",
      "strikeHist.switchedTo": "Bascul\u00e9 vers : {station}",
      "strikeHist.readyEmail": "E-mail pr\u00eat \u00e0 copier pour FIP",
      "strikeHist.copyEmail": "Copier l\u2019e-mail"
    }
  };

  let currentLang = DEFAULT_LANG;
  const listeners = new Set();
  let subscribed = false;

  function normalizeLang(lang) {
    return lang === "en" ? "en" : "fr";
  }

  function hasChromeStorage() {
    return typeof chrome !== "undefined" && Boolean(chrome.storage && chrome.storage.local);
  }

  function readLocalStorageLang() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeLang(raw) : DEFAULT_LANG;
    } catch (_err) {
      return DEFAULT_LANG;
    }
  }

  function writeLocalStorageLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage errors in restricted modes.
    }
  }

  function getLang() {
    return currentLang;
  }

  function hasKey(key) {
    if (!key) return false;
    const dict = MESSAGES[currentLang] || MESSAGES[DEFAULT_LANG];
    const fallback = MESSAGES.en || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ||
      Object.prototype.hasOwnProperty.call(fallback, key);
  }

  function t(key, vars) {
    const dict = MESSAGES[currentLang] || MESSAGES[DEFAULT_LANG];
    const fallback = MESSAGES.en || {};
    let str = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : (Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key);
    if (vars && typeof vars === "object") {
      Object.keys(vars).forEach((name) => {
        str = str.replace(new RegExp(`\\{${name}\\}`, "g"), String(vars[name]));
      });
    }
    return str;
  }

  function syncLangToggleButtons() {
    const frBtn = document.getElementById("btn-lang-fr");
    const enBtn = document.getElementById("btn-lang-en");
    if (frBtn) {
      const active = currentLang === "fr";
      frBtn.classList.toggle("is-active", active);
      frBtn.setAttribute("aria-pressed", active ? "true" : "false");
    }
    if (enBtn) {
      const active = currentLang === "en";
      enBtn.classList.toggle("is-active", active);
      enBtn.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function applyTranslations(root) {
    const scope = root && typeof root.querySelectorAll === "function" ? root : document;
    if (document.documentElement) {
      document.documentElement.lang = currentLang;
    }

    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && hasKey(key)) el.textContent = t(key);
    });
    scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && hasKey(key)) el.innerHTML = t(key);
    });
    scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && hasKey(key)) el.setAttribute("placeholder", t(key));
    });
    scope.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key && hasKey(key)) el.setAttribute("title", t(key));
    });
    scope.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && hasKey(key)) el.setAttribute("aria-label", t(key));
    });

    syncLangToggleButtons();
  }

  function notifyListeners() {
    listeners.forEach((fn) => {
      try {
        fn(currentLang);
      } catch (_err) {
        // Keep other listeners running.
      }
    });
  }

  function setLang(lang, persist = true) {
    const next = normalizeLang(lang);
    currentLang = next;
    writeLocalStorageLang(next);
    if (persist && hasChromeStorage()) {
      try {
        chrome.storage.local.set({ [STORAGE_KEY]: next });
      } catch (_err) {
        // Fallback already written to localStorage.
      }
    }
    applyTranslations(document);
    notifyListeners();
    return currentLang;
  }

  async function loadLang() {
    let loaded = DEFAULT_LANG;
    if (hasChromeStorage()) {
      try {
        const res = await chrome.storage.local.get({ [STORAGE_KEY]: null });
        if (res && res[STORAGE_KEY]) {
          loaded = normalizeLang(res[STORAGE_KEY]);
        } else {
          loaded = readLocalStorageLang();
        }
      } catch (_err) {
        loaded = readLocalStorageLang();
      }
    } else {
      loaded = readLocalStorageLang();
    }
    currentLang = loaded;
    applyTranslations(document);
    return currentLang;
  }

  function onLangChange(fn) {
    if (typeof fn !== "function") return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function subscribeLangChanges() {
    if (subscribed) return;
    subscribed = true;
    if (hasChromeStorage() && chrome.storage.onChanged && typeof chrome.storage.onChanged.addListener === "function") {
      chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "local" || !changes || !changes[STORAGE_KEY]) return;
        const next = normalizeLang(changes[STORAGE_KEY].newValue);
        if (next === currentLang) return;
        currentLang = next;
        writeLocalStorageLang(next);
        applyTranslations(document);
        notifyListeners();
      });
    }
  }

  window.SuperFipI18n = {
    STORAGE_KEY,
    DEFAULT_LANG,
    SUPPORTED_LANGS,
    getLang,
    setLang,
    loadLang,
    t,
    applyTranslations,
    onLangChange,
    subscribeLangChanges
  };
})();
