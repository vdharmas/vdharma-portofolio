import { usePlatform } from "../hooks/usePlatform";
import HomeMobile from "./HomeMobile";
import HomeDesktop from "./HomeDesktop";

function Home() {
  const platform = usePlatform();

  return platform === "mobile" ? <HomeMobile /> : <HomeDesktop />;
}

export { Home };
