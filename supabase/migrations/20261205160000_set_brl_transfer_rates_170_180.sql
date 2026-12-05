-- Canonical current BRL -> CUP transfer pricing.
-- R$1–99 => 170 CUP/BRL; R$100+ => 180 CUP/BRL.
DO $$
DECLARE
  low_id public.rates.id%TYPE;
  high_id public.rates.id%TYPE;
BEGIN
  SELECT id INTO low_id FROM public.rates
  WHERE origin_country='BR' AND origin_currency='BRL'
    AND method_category='transferencia' AND dest_currency='CUP'
    AND min_amount < 100
  ORDER BY CASE WHEN min_amount=1 AND max_amount=99 THEN 0 ELSE 1 END,
           updated_at DESC NULLS LAST LIMIT 1;

  SELECT id INTO high_id FROM public.rates
  WHERE origin_country='BR' AND origin_currency='BRL'
    AND method_category='transferencia' AND dest_currency='CUP'
    AND min_amount >= 100
  ORDER BY CASE WHEN min_amount=100 AND max_amount IS NULL THEN 0 ELSE 1 END,
           min_amount ASC, updated_at DESC NULLS LAST LIMIT 1;

  UPDATE public.rates SET active=false, updated_at=now()
  WHERE origin_country='BR' AND origin_currency='BRL'
    AND method_category='transferencia' AND dest_currency='CUP';

  IF low_id IS NULL THEN
    INSERT INTO public.rates(origin_country,origin_currency,method_category,dest_currency,
      rate,time_min_minutes,time_max_minutes,min_amount,max_amount,active)
    VALUES('BR','BRL','transferencia','CUP',170,15,30,1,99,true);
  ELSE
    UPDATE public.rates SET rate=170,min_amount=1,max_amount=99,active=true,updated_at=now()
    WHERE id=low_id;
  END IF;

  IF high_id IS NULL THEN
    INSERT INTO public.rates(origin_country,origin_currency,method_category,dest_currency,
      rate,time_min_minutes,time_max_minutes,min_amount,max_amount,active)
    VALUES('BR','BRL','transferencia','CUP',180,15,30,100,NULL,true);
  ELSE
    UPDATE public.rates SET rate=180,min_amount=100,max_amount=NULL,active=true,updated_at=now()
    WHERE id=high_id;
  END IF;
END $$;
