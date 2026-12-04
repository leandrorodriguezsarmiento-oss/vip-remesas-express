-- Correct BRL -> CUP transfer brackets: R$20–99 = 175 CUP/BRL; R$100+ = 186.
-- Normalize existing rows and create missing brackets safely.
UPDATE public.rates
SET rate = 175, min_amount = 20, max_amount = 99, active = true, updated_at = now()
WHERE origin_country = 'BR' AND origin_currency = 'BRL'
  AND method_category = 'transferencia' AND dest_currency = 'CUP'
  AND min_amount < 100;

UPDATE public.rates
SET rate = 186, active = true, updated_at = now()
WHERE origin_country = 'BR' AND origin_currency = 'BRL'
  AND method_category = 'transferencia' AND dest_currency = 'CUP'
  AND min_amount >= 100;

INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 175, 15, 30, 20, 99, true
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates WHERE origin_country = 'BR' AND origin_currency = 'BRL'
    AND method_category = 'transferencia' AND dest_currency = 'CUP'
    AND min_amount = 20 AND max_amount = 99
);

INSERT INTO public.rates (
  origin_country, origin_currency, method_category, dest_currency,
  rate, time_min_minutes, time_max_minutes, min_amount, max_amount, active
)
SELECT 'BR', 'BRL', 'transferencia', 'CUP', 186, 15, 30, 100, NULL, true
WHERE NOT EXISTS (
  SELECT 1 FROM public.rates WHERE origin_country = 'BR' AND origin_currency = 'BRL'
    AND method_category = 'transferencia' AND dest_currency = 'CUP'
    AND min_amount = 100 AND max_amount IS NULL
);
