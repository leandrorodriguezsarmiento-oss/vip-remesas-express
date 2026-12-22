-- Close the one-cent gap at the BRL -> CUP transfer boundary.
-- R$150 must match the upper active bracket (historically stored as 150.01).
UPDATE public.rates
SET min_amount = 150, updated_at = now()
WHERE origin_country = 'BR'
  AND origin_currency = 'BRL'
  AND method_category = 'transferencia'
  AND dest_currency = 'CUP'
  AND active = true
  AND min_amount = 150.01;
