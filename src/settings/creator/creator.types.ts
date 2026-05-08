export const SettingsSections = [
    "General",
    "Dates",
    "Eras",
    "Light levels",
    "Seasons & weather",
    "Locations",
    "Celestial bodies",
    "Events",
] as const;
export type CreatorSection = (typeof SettingsSections)[number];
