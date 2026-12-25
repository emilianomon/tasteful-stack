export class PromiseUtil {

  public static async sleep(milliseconds: number) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, milliseconds);
    });
  }

}
