
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (process.env as any).SUPABASE_URL;
const supabaseAnonKey = (process.env as any).SUPABASE_ANON_KEY;

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Funzione helper per salvare un lead su Supabase con fallback su localStorage
 */
export const syncLeadToCloud = async (leadData: any) => {
  if (!supabase) {
    console.debug("Supabase non configurato, uso storage locale.");
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('leads')
      .insert([{
        customer_name: leadData.customerName,
        phone_number: leadData.phoneNumber,
        email: leadData.email,
        service_type: leadData.serviceType,
        source: leadData.source,
        details: leadData.details,
        status: leadData.status,
        priority: leadData.priority
      }])
      .select();

    if (error) throw error;
    return data[0];
  } catch (err) {
    console.error("Errore sincronizzazione cloud:", err);
    return null;
  }
};
