export type Tid = string;
export type TImageUrl = string;

export type TStatus = "idle" | "loading" | "succeeded" | "failed";

type TBase = {
   id: Tid;
   createAt: string;
   updateAt: string;
};

export type TArtist = {
   name: string;
   image: TImageUrl;
   isVerified: boolean;
} & TBase;

export interface IBase {
   id: Tid;
   createAt: string;
   updateAt: string;
}

export interface IArtist extends IBase {
   name: string;
   image: TImageUrl;
   isVerified: boolean;
}

export interface ITrack extends IBase {
   artist: IArtist;
   title: string;
   duration: number;
   isPublished: boolean;
   audioUrl: string;
}
