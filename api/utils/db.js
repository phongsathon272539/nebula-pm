import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function getUser(token) {
  try {
    const secret = process.env.JWT_SECRET;
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, secret);
    return decoded;
  } catch (err) {
    return null;
  }
}

export async function queryDB(table, query = {}) {
  let q = supabase.from(table).select('*');

  Object.keys(query).forEach(key => {
    if (key === 'eq') {
      Object.entries(query[key]).forEach(([k, v]) => {
        q = q.eq(k, v);
      });
    } else if (key === 'range') {
      Object.entries(query[key]).forEach(([k, [start, end]]) => {
        q = q.range(k, start, end);
      });
    }
  });

  const { data, error } = await q;
  if (error) throw error;
  return data;
}

export async function insertDB(table, record) {
  const { data, error } = await supabase.from(table).insert(record).select();
  if (error) throw error;
  return data[0];
}

export async function updateDB(table, id, updates) {
  const { data, error } = await supabase
    .from(table)
    .update(updates)
    .eq('id', id)
    .select();
  if (error) throw error;
  return data[0];
}

export async function deleteDB(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw error;
  return true;
}
