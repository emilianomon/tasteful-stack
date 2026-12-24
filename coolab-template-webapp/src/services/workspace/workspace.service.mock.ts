type WorkspaceMember = {
  email: string;
  id: string;
  name: string | null;
  role: 'admin' | 'member' | 'owner';
};

type Workspace = {
  id: string;
  members: Array<WorkspaceMember>;
  name: string;
  picture: string | null;
};

const data: Array<Workspace> = [{
  id: 'coolab',
  members: [{
    email: 'alex@coolab.dev',
    id: 'alex-morgan',
    name: 'Alex Morgan',
    role: 'owner',
  }, {
    email: 'sam@coolab.dev',
    id: 'sam-rivera',
    name: 'Sam Rivera',
    role: 'member',
  }],
  name: 'Coolab',
  picture: null,
}, {
  id: 'personal',
  members: [],
  name: 'Personal',
  picture: null,
}];

export { data };
