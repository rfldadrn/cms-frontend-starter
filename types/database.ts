// types/database.ts
export interface Company {
  id: string
  company_code: string
  industry_type: string | null
  created_at: string
}

export interface CompanyProfile {
  id: string
  company_id: string
  display_name: string
  address: string | null
  contact_info: {
    whatsapp?: string
    email?: string
    phone?: string
    instagram?: string
  }
  branding: {
    logo_url?: string
    banner_url?: string
    primary_color?: string
  }
  about_us: string | null
  vision_mission: {
    vision?: string
    mission?: string[]
  }
  additional_info: Record<string, any>
  updated_at: string
}

export interface Offering {
  id: string
  company_id: string
  title: string
  description: string | null
  price_label: string | null
  image_path: string | null
  display_order: number
  is_active: boolean
  created_at: string
}

export interface AdditionalSection {
  id: string
  company_id: string
  section_key: string
  section_title: string | null
  content: Record<string, any>
  display_order: number
  created_at: string
}
