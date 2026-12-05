-- Repair legacy overlapping BRL -> CUP transfer tiers in-place.
-- Keep exactly two active brackets: R$20-99 at 175 and R$100+ at 186.
DO $$
DECLARE
  lower_id public.rates.id%TYPE;
  upper_id public.rates.id%TYPE;
BEGIN
  SELECT id INTO lower_id
  FROM public.rates
  WHERE origin_country='BR' AND origin_currency='BRL'
    AND method_category='transferencia' AND dest_currency='CUP'
    AND min_amount < 100
  ORDER BY CASE WHEN min_amount=20 AND max_amount=99 THEN 0 ELSE 1 END,
           updated_at DESC NULLS LAST
  LIMIT 1;

  SELECT id INTO upper_id
  FROM public.rates
  WHERE origin_country='BR' AND origin_currency='BRL'
    AND method_category='transferencia' AND dest_currency='CUP'
    AND min_amount >= 100
  ORDER BY CASE WHEN min_amount=100 AND max_amount IS NULL THEN 0
                WHEN min_amount=100 THEN 1 ELSE 2 END,
           min_amount ASC, updated_at DESC NULLS LAST
  LIMIT 1;

  UPDATE public.rates
  SET active=false, updated_at=now()
  WHERE origin_country='BR' AND origin_currency='BRL'
    AND method_category='transferencia' AND dest_currency='CUP';

  IF lower_id IS NULL THEN
    INSERT INTO public.rates (origin_country,origin_currency,method_category,dest_currency,
      rate,time_min_minutes,time_max_minutes,min_amount,max_amount,active)
    VALUES ('BR','BRL','transferencia','CUP',175,15,30,20,99,true);
  ELSE
    UPDATE public.rates SET rate=175,min_amount=20,max_amount=99,active=true,updated_at=now()
    WHERE id=lower_id;
  END IF;

  IF upper_id IS NULL THEN
    INSERT INTO public.rates (origin_country,origin_currency,method_category,dest_currency,
      rate,time_min_minutes,time_max_minutes,min_amount,max_amount,active)
    VALUES ('BR','BRL','transferencia','CUP',186,15,30,100,NULL,true);
  ELSE
    UPDATE public.rates SET rate=186,min_amount=100,max_amount=NULL,active=true,updated_at=now()
    WHERE id=upper_id;
  END IF;
END $$;
