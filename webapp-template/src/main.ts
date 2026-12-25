import './main.css';

import { App } from '@self/app';
import { DataUtil } from '@self/utils';
import { mount } from 'svelte';

const app = mount(App, {
  target: DataUtil.ensure({ value: document.getElementById('app') }),
});

export default app;
