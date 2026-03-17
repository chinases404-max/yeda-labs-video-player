# YedaLabs - Developer Assignment Solution

Custom React + TypeScript video player built from scratch using the native HTML video element and hls.js for HLS support.

## Setup

```bash
npm install
npm run dev
```

App runs on http://localhost:8080

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run test
```

## Assignment Input Used

HLS playlist URL:

```text
https://vz-50e60d70-540.b-cdn.net/b87ac5f4-2cf0-42d1-acc8-32a89d3c71c7/playlist.m3u8
```

Video length: 348 seconds

Chapters:

- Introduction & Course Overview (0-15)
- Curiosity's Role in Critical & Creative Thinking (15-58)
- Analytical vs Creative Thinking Explained (58-117)
- Building Your Bank of Dots (117-139)
- Practical Strategies to Stay Curious (139-226)
- Benefits of Curiosity (226-313)
- Conclusion & Recap (313-348)

## Requirement Coverage

1. Built from scratch:
- Native video element with custom controls.
- No third-party UI player component used.

2. Design implementation:
- Full custom restyle implemented with Styled Components.
- Layout, timeline, tooltip, controls, and quality menu were redesigned to match the assignment style direction.

3. HLS + resolution switching:
- hls.js integration in src/hooks/useHls.ts.
- Quality levels parsed from manifest and selectable from settings menu.

4. Chapters on timeline:
- Chapter segments rendered proportionally on the timeline.
- Progress fill shown per chapter as playback advances.

5. Timeline interactions:
- Hover shows current time and chapter title.
- Click seeks video to selected time.

## Architecture

- src/components/VideoPlayer/VideoPlayer.tsx:
	orchestrates refs, hooks, and UI composition.
- src/components/VideoPlayer/ui:
	presentational components (controls, timeline, tooltip, settings).
- src/hooks:
	behavior modules for HLS, playback controls, video time, timeline hover.
- src/components/VideoPlayer/utils:
	pure helpers for chapter math and time formatting.

## Notes

- Settings menu supports Auto and specific resolutions, and closes on outside click and Escape.
- Timeline math is clamped to prevent out-of-bounds seek/tooltip values.
- Unit tests cover utilities and hooks (useTimeline, usePlayerControls, useVideoTime, useHls).
- Integration tests cover key VideoPlayer interaction scenarios.
- ErrorBoundary prevents full white-screen crashes.
- Loading and playback error states are shown in-player.
- Keyboard shortcuts: Space, Left/Right, M, F.

---

## 5. Chapter-based timeline

Each chapter is rendered as an individual segment, allowing:

* independent progress tracking
* visual separation
* easier chapter management
