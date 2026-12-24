import { Exception, ExceptionParams } from '@self/abstractions/exception';

export class ForbiddenException extends Exception {
  public readonly permissions?: Array<string>;

  constructor(params: Omit<ExceptionParams, 'status'> & {
    permissions?: Array<string>;
  }) {
    super({
      ...params,
      status: 403,
    });
    this.permissions = params.permissions;
  }

  public override toHandlerResponse() {
    const response = {
      ...super.toHandlerResponse(),
      ...(this.permissions ? { permissions: this.permissions } : {}),
    };

    return response;
  }
}
