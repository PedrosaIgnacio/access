export interface Entry {
  id: number;
  document_number: string;
  first_name: string;
  last_name: string;
  gender: 'M' | 'F' | 'O'; // Male, Female, Other
  procedure_number: number;
  family_group: number;
  neighborhood: number;
  reason: string;
  entry_type: number; // Podrías hacer un enum si hay tipos definidos
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  plate_number: string;
}
