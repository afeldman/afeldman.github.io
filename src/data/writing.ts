export interface WritingPreview {
  title: string;
  description: string;
  url: string;
}

// Empty until the blog ships (Phase 2). Writing.astro renders a placeholder
// message when this is empty and switches to cards automatically once posts
// land here — no component changes required.
export const writingPreview: WritingPreview[] = [];
