import FirstPart from "./component/first";
import JoinUs from "./component/joinUs";

const AboutUs = () => {
  return (
    <div className="pt-28">
      <div className="px-24 max-xl:px-10 max-md:px-5">
        <FirstPart />
      </div>
      <div className="px-24 max-xl:px-10 max-md:px-5">
        <JoinUs />
      </div>
    </div>
  );
};

export default AboutUs;
