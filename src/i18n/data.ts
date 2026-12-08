import type { Locale } from './types';

// Localized data collections. The en/ root files are imported for the default
// locale; the de/ directory holds the German variants. Selected via the helper
// functions below based on the active locale of the requesting page.

import { projects as enProjects } from '../data/en/projects';
import { writingPreview as enWriting } from '../data/en/writing';
import { technologies as enTechnologies } from '../data/en/technologies';
import { timeline as enTimeline } from '../data/en/timeline';
import { campus as enCampus } from '../data/en/campus';
import { publications } from '../data/publications';

import { projects as deProjects } from '../data/de/projects';
import { writingPreview as deWriting } from '../data/de/writing';
import { technologies as deTechnologies } from '../data/de/technologies';
import { timeline as deTimeline } from '../data/de/timeline';
import { campus as deCampus } from '../data/de/campus';

export const dataByLocale: Record<
  Locale,
  {
    projects: typeof enProjects;
    writing: typeof enWriting;
    technologies: typeof enTechnologies;
    timeline: typeof enTimeline;
    campus: typeof enCampus;
    publications: typeof publications;
  }
> = {
  en: {
    projects: enProjects,
    writing: enWriting,
    technologies: enTechnologies,
    timeline: enTimeline,
    campus: enCampus,
    publications,
  },
  de: {
    projects: deProjects,
    writing: deWriting,
    technologies: deTechnologies,
    timeline: deTimeline,
    campus: deCampus,
    publications,
  },
};
