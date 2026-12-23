-- Organizer permissions
CREATE TABLE IF NOT EXISTS public.organizer_permissions (
  user_id uuid NOT NULL,
  permission text NOT NULL CHECK (permission IN ('remesas','recargas','tienda')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, permission)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.organizer_permissions TO authenticated;
GRANT ALL ON public.organizer_permissions TO service_role;
ALTER TABLE public.organizer_permissions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_organizer_permission(_user_id uuid, _permission text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = 'admin'
  )
  OR EXISTS (
    SELECT 1
    FROM public.user_roles ur
    JOIN public.organizer_permissions op ON op.user_id = ur.user_id
    WHERE ur.user_id = _user_id
      AND ur.role = 'organizador'
      AND op.permission = _permission
  );
$$;
REVOKE EXECUTE ON FUNCTION public.has_organizer_permission(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_organizer_permission(uuid, text) TO authenticated, service_role;

DROP POLICY IF EXISTS "Admins manage organizer permissions" ON public.organizer_permissions;
CREATE POLICY "Admins manage organizer permissions"
ON public.organizer_permissions FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Organizers read own permissions" ON public.organizer_permissions;
CREATE POLICY "Organizers read own permissions"
ON public.organizer_permissions FOR SELECT TO authenticated
USING (user_id = auth.uid());

INSERT INTO public.organizer_permissions (user_id, permission)
SELECT ur.user_id, p.permission
FROM public.user_roles ur
CROSS JOIN (VALUES ('remesas'), ('recargas'), ('tienda')) AS p(permission)
WHERE ur.role = 'organizador'
ON CONFLICT (user_id, permission) DO NOTHING;

-- Cash delivery locations
CREATE TABLE IF NOT EXISTS public.cash_delivery_locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  municipality text NOT NULL UNIQUE,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cash_delivery_locations TO authenticated;
GRANT ALL ON public.cash_delivery_locations TO service_role;
ALTER TABLE public.cash_delivery_locations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Signed-in reads active cash delivery locations" ON public.cash_delivery_locations;
CREATE POLICY "Signed-in reads active cash delivery locations"
ON public.cash_delivery_locations FOR SELECT TO authenticated
USING (active = true OR public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins manage cash delivery locations" ON public.cash_delivery_locations;
CREATE POLICY "Admins manage cash delivery locations"
ON public.cash_delivery_locations FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

INSERT INTO public.cash_delivery_locations (municipality, active, sort_order) VALUES
  ('La Habana', true, 10),
  ('Matanzas', true, 20),
  ('Las Tunas', true, 30),
  ('Santiago de Cuba', true, 40)
ON CONFLICT (municipality) DO NOTHING;

-- Internal push dispatch tokens (server only)
CREATE TABLE IF NOT EXISTS public.bot_publish_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  token_hash text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.bot_publish_tokens TO service_role;
ALTER TABLE public.bot_publish_tokens ENABLE ROW LEVEL SECURITY;

-- Optional columns the app already reads
ALTER TABLE public.mercadopago_payments
  ADD COLUMN IF NOT EXISTS order_id text,
  ADD COLUMN IF NOT EXISTS qr_code text;
CREATE UNIQUE INDEX IF NOT EXISTS idx_mp_payments_order_id
  ON public.mercadopago_payments (order_id) WHERE order_id IS NOT NULL;

ALTER TABLE public.rates ADD COLUMN IF NOT EXISTS max_amount numeric;