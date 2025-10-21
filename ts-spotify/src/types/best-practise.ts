// interface IUser {}
// type TUser = {}
// enum EStatus {}

import type { IArtist } from "./music.types";
import type { IPlaylist } from "./playlist.types";

interface IBadTrack {
   // 50 полей
}

interface ITrackMetadata {
   id: string;
   createAt: Date;
   updatedAt: Date;
}

interface ITrackContent {
   title: string;
   artist: IArtist;
   playlist: IPlaylist;
}

export interface ITrackR extends ITrackContent, ITrackMetadata {
   audioUrl: string;
}
