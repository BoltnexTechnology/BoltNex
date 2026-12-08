import Hero from "./component/Hero";
import MissionStrip from "./component/missionStrip";
import Products from "./component/products";
import AboutBoltNet from "./component/aboutBoltNet";
import MarketOppurtunity from "./component/marketOppurtunity";
import FutureVision from "./component/futureVision";
import Team from "./component/team";

const BoltsHome = () => {
  return (
    <div>
      <div className="px-24 max-xl:px-10 max-md:px-5">
        <Hero />
      </div>
      <MissionStrip />
      <div className="px-24 max-xl:px-10 max-md:px-5">
        <Products />
        <AboutBoltNet />
        <MarketOppurtunity />
        <FutureVision />
        <Team />
      </div>
    </div>
  );
};

export default BoltsHome;
