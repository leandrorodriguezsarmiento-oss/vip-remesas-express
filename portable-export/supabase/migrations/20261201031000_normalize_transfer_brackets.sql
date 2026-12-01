-- Normalize the BRL -> CUP transfer brackets to the requested three-tier setup.
-- Safe to re-run: updates existing bracket rows and inserts only missing brackets.
UPDATE public.rates
SET rate = 170, min_amount = 20, max_amount = 99, active = true, updated_at = now()
WHERE origin_country = 'BR' AND origin_currency = 'BRL'
  AND method_category = 'transferencia' AND dest_currency = 'CUP'
  AND min_amount < 100;

UPDATE public.rates
SET rate = 185, min_amount = 100, max_amount = 149.99, active = true, updated_at = now()
WHERE origin_country = 'BR' AND origin_currency = 'BRL'
  AND method_category = 'transferencia' AND dest_currency = 'CUP'
  AND min_amount >= 100 AND min_amount < 150;

UPDATE public.rates
SET rate = 198, min_amount = 150, max_amount = NULL, active = true, updated_at = now()
WHERE origin_country = 'BR' AND origin_currency = 'BRL'
  AND method_category = 'transferencia' AND dest_currency = 'CUP'
  AND min_amount >= 150;

INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 170, 15, 30, 20, 99, true
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates WHERE origin_country = 'BR' AND origin_currency = 'BRL'
    AND method_category = 'transferencia' AND dest_currency = 'CUP' AND min_amount = 20 AND max_amount = 99
);

INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 185, 15, 30, 100, 149.99, true
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates WHERE origin_country = 'BR' AND origin_currency = 'BRL'
    AND method_category = 'transferencia' AND dest_currency = 'CUP' AND min_amount = 100 AND max_amount = 149.99
);

INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 198, 15, 30, 150, NULL, true
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates WHERE origin_country = 'BR' AND origin_currency = 'BRL'
    AND method_category = 'transferencia' AND dest_currency = 'CUP' AND min_amount = 150 AND max_amount IS NULL
);
