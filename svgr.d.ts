declare module "*.svg" {
  import type { FC, SVGProps } from "react";
  const content: FC<SVGProps<SVGElement>>;
  export default content;
}

declare module "*.svg?url" {
  /* eslint @typescript-eslint/no-explicit-any: off */
  const content: any;
  export default content;
}
