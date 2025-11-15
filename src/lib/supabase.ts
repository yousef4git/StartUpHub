import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Supabase Database Helper Functions
 * استخدم هذه الدوال للتعامل مع قاعدة البيانات عبر REST API
 */

// ============= OFFICES =============
export const officesApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('offices')
      .select('*')
      .order('createdAt', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getAvailable() {
    const { data, error } = await supabase
      .from('offices')
      .select('*')
      .eq('status', 'AVAILABLE')
      .order('createdAt', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('offices')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(office: {
    name: string;
    sizeSqm: number;
    monthlyPriceSar: number;
    status?: string;
    floor?: number;
    amenities?: string[];
    photos?: string[];
  }) {
    // توليد UUID للمكتب الجديد
    const id = crypto.randomUUID();
    
    const { data, error } = await supabase
      .from('offices')
      .insert([{
        id, // إضافة ID المولّد
        ...office,
        status: office.status || 'AVAILABLE',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('offices')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('offices')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  async count(status?: string) {
    let query = supabase
      .from('offices')
      .select('*', { count: 'exact', head: true });
    
    if (status) {
      query = query.eq('status', status);
    }
    
    const { count, error } = await query;
    
    if (error) throw error;
    return count || 0;
  }
};

// ============= EVENTS =============
export const eventsApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('startAt', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getPublished() {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('isPublished', true)
      .order('startAt', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async getUpcoming() {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('isPublished', true)
      .gte('startAt', new Date().toISOString())
      .order('startAt', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async getBySlug(slug: string) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(event: {
    title_ar: string;
    title_en: string;
    slug: string;
    description_ar: string;
    description_en: string;
    startAt: string;
    endAt: string;
    location: string;
    capacity?: number;
    coverImg?: string;
    isPublished?: boolean;
  }) {
    const id = crypto.randomUUID();
    
    const { data, error } = await supabase
      .from('events')
      .insert([{
        id,
        ...event,
        isPublished: event.isPublished ?? false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('events')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  async count() {
    const { count, error } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('isPublished', true);
    
    if (error) throw error;
    return count || 0;
  }
};

// ============= MEMBERSHIP PLANS =============
export const membershipPlansApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('membership_plans')
      .select('*')
      .order('sortOrder', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async getByKind(kind: 'COWORKING' | 'PROGRAM') {
    const { data, error } = await supabase
      .from('membership_plans')
      .select('*')
      .eq('kind', kind)
      .order('sortOrder', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async create(plan: any) {
    const id = crypto.randomUUID();
    
    const { data, error } = await supabase
      .from('membership_plans')
      .insert([{
        id,
        ...plan,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('membership_plans')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('membership_plans')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};

// ============= COMPANIES =============
export const companiesApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .order('createdAt', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async create(company: any) {
    const id = crypto.randomUUID();
    
    const { data, error } = await supabase
      .from('companies')
      .insert([{
        id,
        ...company,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('companies')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('companies')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  async count() {
    const { count, error } = await supabase
      .from('companies')
      .select('*', { count: 'exact', head: true });
    
    if (error) throw error;
    return count || 0;
  }
};

// ============= PARTNERS =============
export const partnersApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('partners')
      .select('*')
      .order('createdAt', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async create(partner: any) {
    const id = crypto.randomUUID();
    
    const { data, error } = await supabase
      .from('partners')
      .insert([{
        id,
        ...partner,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('partners')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('partners')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  async count() {
    const { count, error } = await supabase
      .from('partners')
      .select('*', { count: 'exact', head: true });
    
    if (error) throw error;
    return count || 0;
  }
};

// ============= ROOMS =============
export const roomsApi = {
  async getAll() {
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .order('createdAt', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getPublic() {
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .eq('isPublic', true)
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async create(room: any) {
    const id = crypto.randomUUID();
    
    const { data, error } = await supabase
      .from('rooms')
      .insert([{
        id,
        ...room,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('rooms')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('rooms')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};

