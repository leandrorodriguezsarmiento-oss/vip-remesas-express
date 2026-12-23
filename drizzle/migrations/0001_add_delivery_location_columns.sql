ALTER TABLE public.transactions ADD COLUMN IF NOT EXISTS delivery_location text;
ALTER TABLE public.recipients ADD COLUMN IF NOT EXISTS delivery_location text;
CREATE INDEX IF NOT EXISTS transactions_delivery_location_idx
  ON public.transactions (delivery_location) WHERE method_category = 'efectivo';