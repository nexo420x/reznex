export interface AntennaItem {
  id: string;
  user_id?: string;
  author_name: string;
  author_avatar?: string;
  title: string;
  slug: string;
  description: string;
  images: string[];
  location?: string;
  frequency?: string;
  band?: string;
  antenna_type?: string;
  likes_count?: number;
  created_at: string;
}

// 0 fake posts - datele vin exclusiv și 100% real din baza de date Supabase de la utilizatori reali
export const INITIAL_ANTENNAS: AntennaItem[] = [];
