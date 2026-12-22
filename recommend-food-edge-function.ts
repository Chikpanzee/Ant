// Supabase Edge Function: recommend-food
// Deploy trên Supabase Dashboard -> Edge Functions -> Deploy a new function -> Via Editor
// Tên function: recommend-food
// Cài Secret: OPENAI_API_KEY = sk-proj-...
// Tắt "Enforce JWT Verification" trong tab Details của function.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { allergies, customAllergies, notes, catalog, lang } = await req.json();
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) throw new Error("Chưa cài OPENAI_API_KEY trong Secrets");

    const compactCatalog = catalog.map((d: any) => ({
      id: d.id,
      name: lang === "vi" ? d.vi : d.en,
      allergens: d.allergens,
      tags: d.tags,
    }));

    const systemPrompt = `You are a strict food allergy filter and recommender for a group dining app in Vietnam.
Rules:
1. STRICTLY EXCLUDE any dish from the catalog that conflicts with allergies, customAllergies, or negative constraints in notes (e.g. "no beef", "vegan", "không cay").
2. SORT remaining safe dish IDs from best match to worst match based on notes.
3. Optionally suggest up to 2 NEW safe dishes (not in catalog) if they fit the notes well.
Return ONLY valid JSON:
{
  "sorted_safe_ids": ["id1", "id2"],
  "bonus_dishes": [{"vi": "Tên món", "en": "Dish Name"}]
}`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        reasoning_effort: "none",
        response_format: { type: "json_object" },
        max_tokens: 180,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: JSON.stringify({ allergies, customAllergies, notes, catalog: compactCatalog }) },
        ],
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "OpenAI API error");

    const parsed = JSON.parse(data.choices[0].message.content);
    return new Response(
      JSON.stringify({
        sorted_safe_ids: parsed.sorted_safe_ids || [],
        bonus_dishes: parsed.bonus_dishes || [],
        tokens_used: data.usage?.total_tokens ?? 0,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
