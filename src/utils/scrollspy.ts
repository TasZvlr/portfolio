export const NAV_SECTION_IDS = ['sobre', 'projetos', 'stack', 'formacao', 'contato'] as const;

export type SectionId = (typeof NAV_SECTION_IDS)[number];

export interface SectionOffset {
  id: SectionId;
  top: number;
}

export interface ScrollSpyParams {
  sections: ReadonlyArray<SectionOffset>;
  scrollY: number;
  viewportHeight: number;
  documentHeight: number;
  headerHeight: number;
  triggerOffset?: number;
  bottomThreshold?: number;
  fallbackId?: SectionId;
}

export function resolveHashSection(
  hash: string,
  validIds: ReadonlyArray<SectionId> = NAV_SECTION_IDS
): SectionId | null {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned) return null;
  if (cleaned === 'topo') {
    return validIds[0] ?? null;
  }
  return validIds.find((id) => id === cleaned) ?? null;
}

export function resolveActiveSection({
  sections,
  scrollY,
  viewportHeight,
  documentHeight,
  headerHeight,
  triggerOffset = 110,
  bottomThreshold = 24,
  fallbackId = NAV_SECTION_IDS[0]
}: ScrollSpyParams): SectionId {
  const first = sections[0];
  const last = sections[sections.length - 1];
  if (!first || !last) {
    return fallbackId;
  }

  if (scrollY <= 4) {
    return first.id;
  }

  if (
    documentHeight > viewportHeight &&
    viewportHeight + scrollY >= documentHeight - bottomThreshold
  ) {
    return last.id;
  }

  const triggerLine = scrollY + headerHeight + triggerOffset;
  let activeId: SectionId = first.id;

  for (const section of sections) {
    if (triggerLine >= section.top) {
      activeId = section.id;
    }
  }

  return activeId;
}

export function getExpectedSectionScrollTop(
  sectionTop: number,
  headerHeight: number,
  viewportHeight: number,
  documentHeight: number,
  scrollPaddingOffset = 18
): number {
  const maxScroll = Math.max(0, documentHeight - viewportHeight);
  const rawTarget = Math.max(0, sectionTop - (headerHeight + scrollPaddingOffset));
  return Math.min(rawTarget, maxScroll);
}
