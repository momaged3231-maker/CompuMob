export const MAX_SERVICE_GALLERY_IMAGES = 6;

/**
 * Curated fallback photos used when the admin has not uploaded a gallery
 * for a service from the CMS. Admin values always take precedence.
 */
export const DEFAULT_SERVICE_GALLERY: Record<string, string[]> = {
  cctv: [
    '/src/assets/images/hero_tiandy_dahab_1797013528406.webp',
    '/src/assets/images/service_cctv_tiandy_1796776968492.webp',
    '/src/assets/images/project_dahab_resort_cctv_1796803182204.webp',
  ],
  networking: [
    '/src/assets/images/compumob_networking_1797015894965.webp',
    '/src/assets/images/service_networking_wifi_1796776980355.webp',
    '/src/assets/images/project_lagoon_wifi_mesh_1796803179756.webp',
  ],
  'smart-security': [
    '/src/assets/images/service_smart_security_1796776969818.webp',
    '/src/assets/images/project_villa_smart_access_1796803180199.webp',
  ],
  'it-support': [
    '/src/assets/images/compumob_it_support_1797015895941.webp',
    '/src/assets/images/service_it_support_1796776971978.webp',
    '/src/assets/images/project_office_workstation_it_1796803184893.webp',
  ],
  'audio-pa': [
    '/src/assets/images/compumob_audio_pa_1797015897295.webp',
    '/src/assets/images/project_beach_cafe_audio_pos_1796803182927.webp',
  ],
  pos: [
    '/src/assets/images/compumob_pos_1797015901645.webp',
    '/src/assets/images/service_pos_cafe_1796776981202.webp',
    '/src/assets/images/project_beach_cafe_audio_pos_1796803182927.webp',
  ],
  'printing-office': [
    '/src/assets/images/compumob_printing_1797015902660.webp',
  ],
  'ups-power': [
    '/src/assets/images/compumob_ups_power_1797015900318.webp',
    '/src/assets/images/service_ups_power_1796776981193.webp',
    '/src/assets/images/project_dive_center_ups_1796803183287.webp',
  ],
  'mobile-accessories': [
    '/assets/accessories/cases-counter.jpg',
    '/assets/accessories/charging-wall.jpg',
    '/assets/accessories/audio-creator.jpg',
    '/src/assets/images/shop_wide_center_v3_1797160684618.jpg',
  ],
};

export function getServiceGalleryImages(
  slug: string,
  adminImages?: string[] | undefined,
): string[] {
  const custom = Array.isArray(adminImages)
    ? adminImages
        .map((url) => String(url ?? '').trim())
        .filter(Boolean)
        .slice(0, MAX_SERVICE_GALLERY_IMAGES)
    : [];
  if (custom.length > 0) return custom;
  return DEFAULT_SERVICE_GALLERY[slug] ?? [];
}
