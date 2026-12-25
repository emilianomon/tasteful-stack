import { UnmountableContext } from '@self/abstractions';

type State = {
  activeTab: 'general' | 'members';
  isOpened: boolean;
  mode: 'create' | 'update';
};

export class WorkspaceSettingsOverlayController extends UnmountableContext {

  public state = this.createState<State>({
    activeTab: 'general',
    isOpened: false,
    mode: 'create',
  });
  private general: {
    isPending: () => boolean;
  } | undefined;
  public members: {
    closeDialogs: () => void;
    isPending: () => boolean;
    openInviteDialog: () => void;
  } | undefined;

  public close() {
    if(!this.canTransition()) {
      return;
    }

    this.members?.closeDialogs();
    this.state.data.isOpened = false;
  }

  public openAdd() {
    if(!this.canTransition()) {
      return;
    }

    this.state.batch(data => {
      data.activeTab = 'general';
      data.isOpened = true;
      data.mode = 'create';
    });
    this.members?.closeDialogs();
  }

  public open(tab: 'general' | 'members' = 'general') {
    if(!this.canTransition()) {
      return;
    }

    this.state.batch(data => {
      data.activeTab = tab;
      data.isOpened = true;
      data.mode = 'update';
    });
    this.members?.closeDialogs();
  }

  public registerMembers(input: {
    closeDialogs: () => void;
    isPending: () => boolean;
    openInviteDialog: () => void;
  }) {
    this.members = input;

    const cleanup = () => {
      this.members = undefined;
    };
    return cleanup;
  }

  public registerGeneral(input: { isPending: () => boolean; }) {
    this.general = input;

    const cleanup = () => {
      this.general = undefined;
    };
    return cleanup;
  }

  public canTransition() {
    const allowed = !this.general?.isPending() && !this.members?.isPending();
    return allowed;
  }

}
