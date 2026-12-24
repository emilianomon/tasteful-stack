import {
  getContext,
  hasContext,
  setContext,
} from 'svelte';

import { Context } from '../context';

export abstract class UnmountableContext extends Context {

  public static create<TContext extends UnmountableContext>(
    this: new () => TContext,
  ) {
    const instance = new this();
    setContext(this, instance);

    return instance;
  }

  public static get<TContext extends UnmountableContext>(
    this: new () => TContext,
  ) {
    if(!hasContext(this)) {
      throw new Error('The requested context is not available in this component tree.');
    }

    const instance = getContext<TContext>(this);
    return instance;
  }
}
