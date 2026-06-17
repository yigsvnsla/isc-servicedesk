import * as React from "react";

type Props = { name: string };

export function GoVar({ name }: Props) {
  return <>{`___GO:${name}___`}</>;
}
