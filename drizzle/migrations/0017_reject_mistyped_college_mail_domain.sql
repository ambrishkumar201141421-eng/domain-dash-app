CREATE OR REPLACE FUNCTION public.is_college_domain(p_domain text)
RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select lower(coalesce(p_domain, '')) <> 'gmail.ac.in'
    and (lower(coalesce(p_domain, '')) ~ '\.(edu|edu\.[a-z]{2}|ac\.[a-z]{2})$'
      or lower(coalesce(p_domain, '')) = any (array['svkmmumbai.onmicrosoft.com']::text[]))
$function$;