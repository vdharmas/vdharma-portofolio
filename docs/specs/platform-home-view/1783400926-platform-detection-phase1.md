# Platform Detection (Phase 1)

This phase adds a `usePlatform` hook that reports `"mobile"` or `"desktop"` based on viewport width, replacing the dead `Platform.OS` reference in `Home.tsx` (a React Native API that does not exist in this Vite/React-Router web app). Phase 2 builds the new desktop swipe view on top of this hook.

## Why

`Home.tsx` currently reads `Platform.OS`, which is undefined in this stack — it would throw at runtime. We need a real, web-native way to tell mobile/phone viewports apart from desktop/tablet viewports so `Home` can branch between the existing scrolling layout and the new paginated desktop layout.

## Breakpoint decision

- **Mobile**: viewport width `< 640px` (phones).
- **Desktop**: viewport width `>= 640px` (tablets — including iPad portrait/landscape — and desktop browsers).

This follows the approved answer that tablets should get the new desktop paginated view, not the current scrolling one. 640px is below the narrowest common tablet width (iPad mini portrait is 744px), so all tablets land in the "desktop" bucket in both orientations, while phones stay in "mobile".

## Implementation

New file: `src/hooks/usePlatform.ts`

```tsx
import { useSyncExternalStore } from "react";

const MOBILE_BREAKPOINT_PX = 640;
const MOBILE_MEDIA_QUERY = `(max-width: ${MOBILE_BREAKPOINT_PX - 1}px)`;

type Platform = "mobile" | "desktop";

function subscribe(callback: () => void) {
  const mediaQueryList = window.matchMedia(MOBILE_MEDIA_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getSnapshot(): Platform {
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches ? "mobile" : "desktop";
}

function getServerSnapshot(): Platform {
  return "desktop";
}

export function usePlatform(): Platform {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```

Notes:

- `useSyncExternalStore` keeps this safe for SSR (per this project's SSR preference) even though the current entry point (`src/App.tsx`) renders client-side only — the hook will still work correctly if SSR is introduced later, falling back to `"desktop"` on the server and reconciling to the real value after hydration.
- Reacts live to window resizing / orientation change via the `matchMedia` `change` listener, so rotating an iPad updates the platform value without a reload.

## Usage in `Home.tsx`

```tsx
const platform = usePlatform();

return platform === "mobile" ? <MobileHome /> : <DesktopHome />;
```

(`MobileHome` / `DesktopHome` extraction and the actual desktop layout are covered in phase 2.)

## Out of scope for this phase

- The actual desktop swipe/paginated UI (phase 2).
- Any change to `Headers.tsx` nav behavior for desktop mode (phase 2).
