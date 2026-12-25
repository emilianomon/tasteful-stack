import { Service } from '@self/abstractions';
import { DataUtil, PromiseUtil } from '@self/utils';

import { data } from './workspace.service.mock';

const requestDelay = 250;

type Workspace = typeof data[number];
type Member = Workspace['members'][number];

class WorkspaceService extends Service {

  private items = DataUtil.clone(data);

  public async addMember(input: { email: string; id: string; }) {
    await PromiseUtil.sleep(requestDelay);

    const item = this.get(input.id);

    const entry: Member = {
      email: input.email.trim().toLowerCase(),
      id: crypto.randomUUID(),
      name: null,
      role: 'member',
    };
    item.members.push(entry);

    const created = DataUtil.clone(entry);
    return created;
  }

  public async create(input: { name: string; picture: string | null; }) {
    await PromiseUtil.sleep(requestDelay);

    const item: Workspace = {
      id: crypto.randomUUID(),
      members: [],
      name: input.name.trim(),
      picture: input.picture,
    };
    this.items.push(item);

    const created = DataUtil.clone(item);
    return created;
  }

  public async getAll() {
    await PromiseUtil.sleep(requestDelay);

    const items = DataUtil.clone(this.items);
    return items;
  }

  public async removeMember(input: { memberId: string; workspaceId: string; }) {
    await PromiseUtil.sleep(requestDelay);

    const item = this.get(input.workspaceId);
    const entry = item.members.find((candidate) => {
      const matches = candidate.id === input.memberId;
      return matches;
    });

    if(!entry) {
      throw new Error('The workspace member to remove does not exist.');
    }

    item.members = item.members.filter((candidate) => {
      const remains = candidate.id !== input.memberId;
      return remains;
    });
  }

  public resetSession() {
    this.items = DataUtil.clone(data);
  }

  public async updateMember(input: {
    memberId: string;
    role: 'admin' | 'member' | 'owner';
    workspaceId: string;
  }) {
    await PromiseUtil.sleep(requestDelay);

    const item = this.get(input.workspaceId);
    const entry = item.members.find((candidate) => {
      const matches = candidate.id === input.memberId;
      return matches;
    });

    if(!entry) {
      throw new Error('The workspace member to update does not exist.');
    }

    entry.role = input.role;

    const updated = DataUtil.clone(entry);
    return updated;
  }

  public async update(input: {
    name: string;
    picture: string | null;
    id: string;
  }) {
    await PromiseUtil.sleep(requestDelay);

    const item = this.get(input.id);

    item.name = input.name.trim();
    item.picture = input.picture;

    const updated = DataUtil.clone(item);
    return updated;
  }

  private get(id: string) {
    const item = this.items.find((item) => {
      const matches = item.id === id;
      return matches;
    });

    if(!item) {
      throw new Error('The requested workspace does not exist.');
    }

    return item;
  }

}

const service = new WorkspaceService();

export { service as WorkspaceService };
