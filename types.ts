
export interface CanonicalSource {
  url: string;
  citation_text: string;
}

export interface ShivaForm {
  id: string;
  primary_name: string;
  sanskrit_name: string;
  short_title: string;
  classification: string;
  meaning: string;
  teaser: string;
  static_image?: string; // Optional field for pre-saved/static images
  canonical_sources: CanonicalSource[];
  story_summary: string;
  iconography: string;
  temples_and_images: string[];
  festivals: string[];
  chronology_context: string;
  image_prompt: string;
  related_figures: string[];
  tags: string[];
  citations: string[];
}

export interface CuratorResponse {
  form: ShivaForm;
}
