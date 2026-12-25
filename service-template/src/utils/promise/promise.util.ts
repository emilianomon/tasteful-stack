class PromiseUtil {
  public async sleep(timeoutMs: number) {
    await new Promise<void>(resolve => {
      setTimeout(resolve, timeoutMs);
    });
  }
}

const util = new PromiseUtil();

export { util as PromiseUtil };
