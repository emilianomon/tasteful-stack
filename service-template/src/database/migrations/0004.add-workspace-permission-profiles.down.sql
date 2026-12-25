BEGIN;

DROP TABLE public.workspace_user_permission_profiles;
DROP TABLE public.permission_profiles;

ALTER TABLE public.workspace_users
  ADD COLUMN role VARCHAR NOT NULL DEFAULT 'member';

UPDATE public.workspace_users
SET role = CASE
  WHEN is_owner THEN 'owner'
  WHEN is_admin THEN 'admin'
  ELSE 'member'
END;

ALTER TABLE public.workspace_users
  ALTER COLUMN role DROP DEFAULT,
  DROP CONSTRAINT ck_workspace_users_owner_admin,
  DROP COLUMN is_owner,
  DROP COLUMN is_admin,
  ADD CONSTRAINT ck_workspace_users_role CHECK (role IN ('owner', 'admin', 'member'));

COMMIT;
