import { Service } from '@self/abstractions';
import { PromiseUtil } from '@self/utils';
import z from 'zod';

const emailSchema = z.string().trim().toLowerCase().email();

class UsersService extends Service {

  public async authenticate(input: { email: string; }) {
    const email = emailSchema.parse(input.email);

    await PromiseUtil.sleep(600);

    const result = { email };
    return result;
  }

}

const service = new UsersService();

export { service as UsersService };
