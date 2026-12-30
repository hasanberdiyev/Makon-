import heroCourtyardVilla from '../assets/images/hero_courtyard_villa_1798618945482.jpg';
import projectResidentialLiving from '../assets/images/project_residential_living_1798618945014.jpg';
import projectResidentialKitchen from '../assets/images/project_residential_kitchen_1798618946305.jpg';
import projectArchitectureExterior from '../assets/images/project_architecture_exterior_1798618948749.jpg';
import projectCommercialGallery from '../assets/images/project_commercial_gallery_1798618950466.jpg';
import studioAtelierTable from '../assets/images/studio_atelier_table_1798618950687.jpg';

export const BUILTIN_MEDIA: Record<string, { src: string; label: string }> = {
  hero_courtyard_villa: {
    src: heroCourtyardVilla,
    label: 'Hovli courtyard residence (Hero)',
  },
  project_residential_living: {
    src: projectResidentialLiving,
    label: 'Warm minimalist living pavilion',
  },
  project_residential_kitchen: {
    src: projectResidentialKitchen,
    label: 'Travertine island & oak kitchen',
  },
  project_architecture_exterior: {
    src: projectArchitectureExterior,
    label: 'Concrete & stone villa exterior',
  },
  project_commercial_gallery: {
    src: projectCommercialGallery,
    label: 'Arched plaster gallery showroom',
  },
  studio_atelier_table: {
    src: studioAtelierTable,
    label: 'Material library worktable',
  },
};

export const BUILTIN_MEDIA_KEYS = Object.keys(BUILTIN_MEDIA);

export function resolveMediaUrl(keyOrUrl: string): string {
  const trimmed = (keyOrUrl || '').trim();
  if (trimmed && Object.prototype.hasOwnProperty.call(BUILTIN_MEDIA, trimmed)) {
    return BUILTIN_MEDIA[trimmed].src;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    // fallback handled below
  }
  return heroCourtyardVilla;
}
