import { useHistory } from "react-router-dom";
import type { FC, PropsWithChildren } from "react";

const BaseLayout: FC<PropsWithChildren> = ({ children }) => {
  const hashHistory = useHistory();

  console.log("[BaseLayout] render");

  return (
    <div>
      <div>
        <button
          type="button"
          onClick={() => {
            hashHistory.push("/");
          }}
        >
          go to home via useHistory
        </button>
        <button
          type="button"
          onClick={() => {
            hashHistory.push("/about");
          }}
        >
          go to about via useHistory
        </button>
        <button
          type="button"
          onClick={() => {
            hashHistory.push("/new-src/home");
          }}
        >
          go to newSrc/home via useHistory
        </button>
      </div>

      <div>
        <a href="#/">go to home via anchor</a>
        <br />
        <a href="#/about">go to about via anchor</a>
        <br />
        <a href="#/new-src/home">go to newSrc/home via anchor</a>
      </div>

      {children}
    </div>
  );
};

export default BaseLayout;
