import { createRoute } from '@hono/zod-openapi';

type Version = 'v1';
type Client = 'pipeline' | 'platform';
type Resource =
  | '_helpers'
  | 'permission-profiles'
  | 'socket'
  | 'users'
  | 'workspaces';
type Param = `{${string}}`;

type Path =
  | `/${Client}/${Version}/${Resource}`
  | `/${Client}/${Version}/${Resource}/${Param}`
  | '/platform/v1/users/send-authentication-link'
  | '/platform/v1/users/authenticate'
  | '/platform/v1/_helpers/upload'
  | '/platform/v1/_helpers/ensure-png'
  | '/platform/v1/_helpers/compress-png'
  | '/platform/v1/_helpers/resize-png'
  | '/platform/v1/permission-profiles/options'
  | '/platform/v1/workspaces/{id}/users'
  | '/platform/v1/workspaces/{id}/users/{userId}';

class RoutingUtil {
  public route: typeof createRoute = config => {
    if(config.request?.body) {
      config.request.body.required = true;
    }

    const route = createRoute(config);

    return route;
  };

  public path<T extends Path>(value: T): T {
    return value;
  }
}

const util = new RoutingUtil();

export { util as RoutingUtil };
