<script lang='ts'>
  import Bell from '@lucide/svelte/icons/bell';
  import Building2 from '@lucide/svelte/icons/building-2';
  import ChartLine from '@lucide/svelte/icons/chart-line';
  import Check from '@lucide/svelte/icons/check';
  import ChevronsUpDown from '@lucide/svelte/icons/chevrons-up-down';
  import EllipsisVertical from '@lucide/svelte/icons/ellipsis-vertical';
  import Globe from '@lucide/svelte/icons/globe';
  import House from '@lucide/svelte/icons/house';
  import LoaderCircle from '@lucide/svelte/icons/loader-circle';
  import LogOut from '@lucide/svelte/icons/log-out';
  import Mail from '@lucide/svelte/icons/mail';
  import Moon from '@lucide/svelte/icons/moon';
  import PanelLeft from '@lucide/svelte/icons/panel-left';
  import Pencil from '@lucide/svelte/icons/pencil';
  import Plus from '@lucide/svelte/icons/plus';
  import Search from '@lucide/svelte/icons/search';
  import Settings from '@lucide/svelte/icons/settings';
  import SquareArrowOutUpRight from '@lucide/svelte/icons/square-arrow-out-up-right';
  import Sun from '@lucide/svelte/icons/sun';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import User from '@lucide/svelte/icons/user';
  import UserPlus from '@lucide/svelte/icons/user-plus';
  import Users from '@lucide/svelte/icons/users';
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';

  const icons = {
    bell: Bell,
    'building-2': Building2,
    'chart-line': ChartLine,
    check: Check,
    'chevrons-up-down': ChevronsUpDown,
    'ellipsis-vertical': EllipsisVertical,
    globe: Globe,
    house: House,
    'loader-circle': LoaderCircle,
    'log-out': LogOut,
    mail: Mail,
    moon: Moon,
    'panel-left': PanelLeft,
    pencil: Pencil,
    plus: Plus,
    search: Search,
    settings: Settings,
    'square-arrow-out-up-right': SquareArrowOutUpRight,
    sun: Sun,
    'trash-2': Trash2,
    user: User,
    'user-plus': UserPlus,
    users: Users,
  };

  type Props = {
    class?: string;
    type: keyof typeof icons;
  };

  let { class: className, type }: Props = $props();
  let Component = $derived(icons[type]);
</script>

<Component
  aria-hidden='true'
  class={ccm(styles.wrapper, className)}
  data-icon-type={type}
/>

<script lang='ts' module>
  const styles = {
    wrapper: ctw`
      size-4
      data-[icon-type=loader-circle]:animate-spin
      motion-reduce:animate-none
    `,
  } satisfies CtwStyles;
</script>
