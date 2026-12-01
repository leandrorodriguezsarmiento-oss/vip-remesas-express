-- VIP Remesas: three configurable BRL -> CUP transfer tiers.
-- Amount 150 belongs to the third tier to avoid overlap with the middle tier.
UPDATE public.rates
SET rate = 170, min_amount = 20, max_amount = 99, updated_at = now()
WHERE origin_country = 'BR' AND method_category = 'transferencia'
  AND dest_currency = 'CUP' AND min_amount < 100
  AND (max_amount IS NULL OR max_amount >= 100);

UPDATE public.rates
SET rate = 185, min_amount = 100, max_amount = 149.99, updated_at = now()
WHERE origin_country = 'BR' AND method_category = 'transferencia'
  AND dest_currency = 'CUP' AND min_amount >= 100 AND min_amount < 150;

UPDATE public.rates
SET rate = 198, min_amount = 150, max_amount = NULL, updated_at = now()
WHERE origin_country = 'BR' AND method_category = 'transferencia'
  AND dest_currency = 'CUP' AND min_amount >= 150;

-- Create the middle tier if it did not exist.
INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 185,
       COALESCE(base.time_min_minutes, 15), COALESCE(base.time_max_minutes, 30),
       100, 149.99, true
FROM (
  SELECT time_min_minutes, time_max_minutes
  FROM public.rates
  WHERE origin_country = 'BR' AND method_category = 'transferencia' AND dest_currency = 'CUP'
  ORDER BY min_amount
  LIMIT 1
) base
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates
  WHERE origin_country = 'BR' AND method_category = 'transferencia'
    AND dest_currency = 'CUP' AND min_amount = 100 AND max_amount = 149.99
);

-- Create the 150+ tier if it did not exist.
INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 198,
       COALESCE(base.time_min_minutes, 15), COALESCE(base.time_max_minutes, 30),
       150, NULL, true
FROM (
  SELECT time_min_minutes, time_max_minutes
  FROM public.rates
  WHERE origin_country = 'BR' AND method_category = 'transferencia' AND dest_currency = 'CUP'
  ORDER BY min_amount
  LIMIT 1
) base
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates
  WHERE origin_country = 'BR' AND method_category = 'transferencia'
    AND dest_currency = 'CUP' AND min_amount = 150 AND max_amount IS NULL
);
