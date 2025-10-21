import type { ITrack } from "./music.types";

interface Props {
   track: ITrack;
}

const Track = ({ track }: Props) => {
   return <div>{track.title}</div>;
};

export default Track;
