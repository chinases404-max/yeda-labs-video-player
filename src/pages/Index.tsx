import VideoPlayer from "../components/VideoPlayer/VideoPlayer.tsx";
import {
  CHAPTERS,
  HLS_URL,
  VIDEO_DURATION,
} from "../components/VideoPlayer/constants.ts";
import styled from "styled-components";

const Page = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 28px;
  background:
    radial-gradient(circle at 85% 14%, rgba(70, 163, 255, 0.2), transparent 34%),
    radial-gradient(circle at 12% 90%, rgba(36, 203, 154, 0.17), transparent 38%),
    linear-gradient(160deg, #060a11 0%, #090f18 56%, #0d121d 100%);
`;

const Index = () => {
  return (
    <Page>
      <VideoPlayer
        src={HLS_URL}
        chapters={CHAPTERS}
        duration={VIDEO_DURATION}
      />
    </Page>
  );
};

export default Index;
