BEGIN;

ALTER TABLE public.workspace_users
  ADD COLUMN is_admin BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN is_owner BOOLEAN NOT NULL DEFAULT FALSE;

UPDATE public.workspace_users
SET is_admin = role IN ('admin', 'owner'),
    is_owner = role = 'owner';

ALTER TABLE public.workspace_users
  DROP COLUMN role,
  ADD CONSTRAINT ck_workspace_users_owner_admin CHECK (NOT is_owner OR is_admin);

CREATE TABLE public.permission_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workspace_id UUID NOT NULL,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(1000) NULL,
  permissions TEXT[] NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_permission_profiles_workspace_id_id UNIQUE (workspace_id, id),
  CONSTRAINT uq_permission_profiles_workspace_id_name UNIQUE (workspace_id, name),
  CONSTRAINT fk_permission_profiles_workspace_id FOREIGN KEY (workspace_id) REFERENCES public.workspaces(id) ON DELETE CASCADE,
  CONSTRAINT ck_permission_profiles_name CHECK (length(name) > 0 AND name = btrim(name)),
  CONSTRAINT ck_permission_profiles_permissions CHECK (
    permissions <@ ARRAY[
      'workspace:manage',
      'workspace:members:manage',
      'workspace:members:read',
      'workspace:permission-profiles:manage',
      'workspace:permission-profiles:read'
    ]::TEXT[]
    AND array_position(permissions, NULL) IS NULL
    AND cardinality(permissions) = num_nonnulls(
      array_position(permissions, 'workspace:manage'),
      array_position(permissions, 'workspace:members:manage'),
      array_position(permissions, 'workspace:members:read'),
      array_position(permissions, 'workspace:permission-profiles:manage'),
      array_position(permissions, 'workspace:permission-profiles:read')
    )
  )
);

CREATE TRIGGER ct_permission_profiles_updated_at_auto_update
  BEFORE UPDATE ON public.permission_profiles
  FOR EACH ROW
  EXECUTE FUNCTION moddatetime('updated_at');

CREATE TABLE public.workspace_user_permission_profiles (
  workspace_id UUID NOT NULL,
  user_id UUID NOT NULL,
  permission_profile_id UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT pk_workspace_user_permission_profiles PRIMARY KEY (workspace_id, user_id, permission_profile_id),
  CONSTRAINT fk_workspace_user_permission_profiles_member FOREIGN KEY (workspace_id, user_id) REFERENCES public.workspace_users(workspace_id, user_id) ON DELETE CASCADE,
  CONSTRAINT fk_workspace_user_permission_profiles_profile FOREIGN KEY (workspace_id, permission_profile_id) REFERENCES public.permission_profiles(workspace_id, id) ON DELETE CASCADE
);

CREATE TRIGGER ct_workspace_user_permission_profiles_updated_at_auto_update
  BEFORE UPDATE ON public.workspace_user_permission_profiles
  FOR EACH ROW
  EXECUTE FUNCTION moddatetime('updated_at');

CREATE INDEX idx_workspace_user_permission_profiles_profile ON public.workspace_user_permission_profiles(workspace_id, permission_profile_id);

COMMIT;
