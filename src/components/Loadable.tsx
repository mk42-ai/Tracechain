import Loader from "./Loader";
import { Suspense, type ComponentType } from "react";

const Loadable = <T extends object>(Component: ComponentType<T>) => {
  return (props: T) => (
    <Suspense fallback={<Loader fullScreen />}>
      <Component {...props} />
    </Suspense>
  );
};

export default Loadable;
