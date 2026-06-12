// src/supabase.js
import { createClient } from '@supabase/supabase-js'

// TODO: 본인의 Supabase Project URL과 anon Key로 변경해 주세요.
const supabaseUrl = 'https://qlgpznvopzucopaewxdd.supabase.co'
const supabaseKey = 'sb_publishable_4b0pWFaRZFFtiBQlmLJnxw_e8oKxCbA'

export const supabase = createClient(supabaseUrl, supabaseKey)