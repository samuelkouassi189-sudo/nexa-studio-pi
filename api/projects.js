import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const {
        number,
        name,
        category,
        live_url,
        image_col1_top,
        image_col1_bottom,
        image_col2,
        sort_order,
      } = req.body;
      if (!name) return res.status(400).json({ error: 'name is required' });
      const { data, error } = await supabase
        .from('projects')
        .insert({
          number,
          name,
          category,
          live_url,
          image_col1_top,
          image_col1_bottom,
          image_col2,
          sort_order: sort_order ?? 0,
        })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
