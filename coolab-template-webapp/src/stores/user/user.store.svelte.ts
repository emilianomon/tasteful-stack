import { Context } from '@self/abstractions';

type State = {
  email: string;
  isAuthenticated: boolean;
  name: string;
  picture: string | null;
};

class UserStore extends Context {

  public state = this.createPersistedState<State>({
    initialData: {
      email: '',
      isAuthenticated: false,
      name: '',
      picture: null,
    },
    persistence: {
      key: 'coolab-template-webapp:UserStore',
      lifetime: 'root',
      storage: localStorage,
    },
  });

  public signIn(input: { email: string; }) {
    this.state.batch(data => {
      data.email = input.email;
      data.isAuthenticated = true;
      data.name = '';
      data.picture = null;
    });
  }

}

const store = new UserStore();

export { store as UserStore };
