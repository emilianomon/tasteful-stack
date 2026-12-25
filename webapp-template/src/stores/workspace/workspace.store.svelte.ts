import { Context } from '@self/abstractions';
import { WorkspaceService } from '@self/services';

type Workspace = Awaited<ReturnType<typeof WorkspaceService.getAll>>[number];

type State = {
  items: Array<Workspace>;
  selectedId: string | null;
};

class WorkspaceStore extends Context {

  public state = this.createState<State>({
    items: [],
    selectedId: null,
  });

  public readonly selected = $derived.by(() => {
    const selected = this.state.data.items.find((item) => {
      const isSelected = item.id === this.state.data.selectedId;
      return isSelected;
    }) ?? this.state.data.items[0];

    return selected;
  });

  public async addMember(input: { email: string; }) {
    const selected = this.selected;

    if(!selected) {
      throw new Error('A selected workspace is required to add a member.');
    }

    const id = selected.id;
    const created = await WorkspaceService.addMember({
      email: input.email,
      id,
    });
    const item = this.get(id);
    item.members.push(created);
  }

  public closeSession() {
    WorkspaceService.resetSession();
    this.state.reset();
  }

  public async create(input: { name: string; picture: string | null; }) {
    const item = await WorkspaceService.create(input);
    const items = [ ...this.state.data.items, item ];

    this.state.batch(data => {
      data.selectedId = item.id;
      data.items = items;
    });
  }

  public async load() {
    if(this.state.data.items.length) {
      return;
    }

    const items = await WorkspaceService.getAll();
    const selectedId = items[0]?.id ?? null;

    this.state.batch(data => {
      data.selectedId = selectedId;
      data.items = items;
    });
  }

  public async removeMember(id: string) {
    const selected = this.selected;

    if(!selected) {
      throw new Error('A selected workspace is required to remove a member.');
    }

    const workspaceId = selected.id;
    await WorkspaceService.removeMember({
      memberId: id,
      workspaceId,
    });
    const item = this.get(workspaceId);
    item.members = item.members.filter((entry) => {
      const remains = entry.id !== id;
      return remains;
    });
  }

  public select(id: string) {
    const exists = this.state.data.items.some((item) => {
      const matches = item.id === id;
      return matches;
    });

    if(!exists) {
      throw new Error('The workspace to select does not exist.');
    }

    this.state.data.selectedId = id;
  }

  public async updateMember(input: { id: string; role: 'admin' | 'member' | 'owner'; }) {
    const selected = this.selected;

    if(!selected) {
      throw new Error('A selected workspace is required to update a member.');
    }

    const workspaceId = selected.id;
    const updated = await WorkspaceService.updateMember({
      memberId: input.id,
      role: input.role,
      workspaceId,
    });
    const item = this.get(workspaceId);
    const stored = item.members.find((entry) => {
      const matches = entry.id === input.id;
      return matches;
    });

    if(!stored) {
      throw new Error('The workspace member to update does not exist.');
    }

    stored.role = updated.role;
  }

  public async updateSelected(input: { name: string; picture: string | null; }) {
    const selected = this.selected;

    if(!selected) {
      throw new Error('A selected workspace is required to update it.');
    }

    const updated = await WorkspaceService.update({
      ...input,
      id: selected.id,
    });
    const items = this.state.data.items.map((item) => {
      const result = item.id === selected.id
        ? updated
        : item;
      return result;
    });
    this.state.data.items = items;
  }

  private get(id: string) {
    const item = this.state.data.items.find((entry) => {
      const matches = entry.id === id;
      return matches;
    });

    if(!item) {
      throw new Error('The workspace to update does not exist.');
    }

    return item;
  }

}

const store = new WorkspaceStore();

export { store as WorkspaceStore };
