// enum EnumAudioQuality {
//    LOW = "96",
//    MEDIUM = '160',
//    HEGH = '320',
//    LOSSLESS = 'FLAC'
// }

export const AudioQuality = {
   LOW: "96",
   MEDIUM: "160",
   HEGH: "320",
   LOSSLESS: "FLAC",
} as const;

export type AudioQuality = (typeof AudioQuality)[keyof typeof AudioQuality];
