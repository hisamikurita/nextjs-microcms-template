import { SectionAbout } from "../components/section-about";
import { SectionMv } from "../components/section-mv";
import { SectionWorks } from "../components/section-works";

export const IndexPage = () => {
  return (
    <>
      <SectionMv />
      <SectionAbout />
      <SectionWorks />
    </>
  );
};
