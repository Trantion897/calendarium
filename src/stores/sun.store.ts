import type { SunState } from "src/schemas/calendar/sun";
import type { YearStoreCache } from "./years.store";
import { derived, readable, get, type Readable } from "svelte/store";
import type { SeasonalData } from "src/schemas/calendar/seasonal";
import type { CalDate, StaticCalendarData } from "src/schemas";
import type { StaticStore } from "./calendar.store";
import { DEFAULT_CALENDAR } from "src/settings/settings.constants";
import { type Location } from "src/schemas/calendar/locations";


export class SunStore {
    constructor(
        public yearCalculator: YearStoreCache,
        public staticStore: StaticStore
    ) {
        
    }

    public getSunStateForDate(
        date: CalDate,
        location?: Readable<Location | null>
    ): Readable<SunState | null> {
        return derived(
            [
                location ?? readable(null),
                this.staticStore.staticData
            ],
            ([location, data]) => {
                return {
                    astronomical_dawn: this.getTimestampOfSolarAltitude(date, location, -18, false, data),
                    nautical_dawn: this.getTimestampOfSolarAltitude(date, location, -12, false, data),
                    civil_dawn: this.getTimestampOfSolarAltitude(date, location, -6, false, data),
                    sunrise: this.getTimestampOfSolarAltitude(date, location, 0, false, data),
                    sunset: this.getTimestampOfSolarAltitude(date, location, 0, true, data),
                    civil_dusk: this.getTimestampOfSolarAltitude(date, location, -6, true, data),
                    nautical_dusk: this.getTimestampOfSolarAltitude(date, location, -12, true, data),
                    astronomical_dusk: this.getTimestampOfSolarAltitude(date, location, -18, true, data),
                }
            }
        )
    }

    private getSolarDeclination(date: CalDate, timestamp: number, config: StaticCalendarData): number {
        // Uses approximation for ecliptic longitude based on Earth with a circular orbit
        // Source: https://en.wikipedia.org/wiki/Position_of_the_Sun#Declination_of_the_Sun
        const axial_tilt:number = config.axialTiltDegrees || DEFAULT_CALENDAR.static.axialTiltDegrees || 0;
        const solar_day_hours = config.solarDayHours || DEFAULT_CALENDAR.static.solarDayHours || 1;
        const solar_day_seconds = solar_day_hours * 3600;
        // Day of the year, including time of day as fractional units
        const day_of_year = 
            this.yearCalculator.dayOfYear(date) +
            timestamp/solar_day_seconds;

        return rad2deg(Math.asin(
            Math.sin(deg2rad(axial_tilt * -1)) * 
            Math.cos(
                deg2rad(
                    (360/365.24) * (day_of_year + 10) + 
                    (360/Math.PI) * 
                    0.0167 * Math.sin(deg2rad((360/365.24) * (day_of_year - 2)))
                )
            )
        ));
        
    }

    /**
     * Get the time the sun will reach a given altitude, in seconds from local solar midnight
     * @param date 
     * @param location 
     * @param solar_altitude Desired solar angle in degrees from the horizon
     * @param afternoon If true, return times when the sun is descending
     * @returns Time in seconds from local solar midnight
     */
    getTimestampOfSolarAltitude(date: CalDate, location: Location | null, solar_altitude: number, afternoon: boolean, data: StaticCalendarData): number {
        console.log("Calculating solar altitude", date, solar_altitude, afternoon);
        const solar_day_hours = data.solarDayHours || DEFAULT_CALENDAR.static.solarDayHours || 1;
        console.log("solar_day_hours", solar_day_hours);

        // Quick approximation of solar declination at noon on the current day
        const solar_declination = deg2rad(this.getSolarDeclination(date, solar_day_hours/2*3600, data));
        console.log("solar_declination", solar_declination)

        const latitude = deg2rad(location?.latitude ?? 0);

        // Source: https://en.wikipedia.org/wiki/Sunrise_equation#Generalized_equation
        let hour_angle = Math.acos(
            (Math.sin(deg2rad(solar_altitude)) - Math.sin(latitude) * Math.sin(solar_declination)) /
            (Math.cos(latitude) * Math.cos(solar_declination))
        );

        if (!afternoon) {
            hour_angle *= -1;
        }

        console.log("hour_angle (rads)", hour_angle);
        
        const time_hours = (hour_angle * solar_day_hours / (2*Math.PI)) + (solar_day_hours/2);
        console.log("time_hours since noon", (hour_angle * solar_day_hours / (2*Math.PI)));
        console.log("Hours between midnight & noon", (solar_day_hours/2));
        console.log("time_hours since midnight", time_hours);
        return time_hours * 3600;

    }

}

function deg2rad(angle_degrees:number): number {
    return angle_degrees * (Math.PI / 180);
    
}

function rad2deg(angle_radians:number): number {
    return angle_radians * (180/Math.PI);
}