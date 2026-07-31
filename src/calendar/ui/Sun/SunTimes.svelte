<script lang="ts">
    import { setNodeIcon } from "@javalent/utilities";
    import { getTypedContext } from "src/calendar/view.utils";
    import type { CalDate } from "src/schemas";
    import Pagination from "src/settings/creator/Containers/events/Pagination.svelte";
    import { timeString } from "src/utils/functions";
    import { get, type Readable } from "svelte/store";
    const store = getTypedContext("store");
    const parent = getTypedContext("parent");

    export let today: Readable<CalDate>

    $: calendar = $store;
    $: staticData = calendar.staticStore.staticData
    $: ephemeral = $store.getEphemeralStore(parent);
    $: currentLocation = ephemeral.currentLocation;
    $: sunState = $store.sunStore.getSunStateForDate($today, currentLocation);

    function displayTime(timestamp: number | undefined, format?: string): string {
        if (timestamp === undefined || isNaN(timestamp)) {
            return "Not today";
        } else {
            return timeString(timestamp, get(calendar), format);
        }
    }

    function timeBetween(start: number, end: number): string {
        const timeDiff = end - start;
        return displayTime(timeDiff, "%{h}h%{mm}m");
    }

    function getTwilightLength(start: number | undefined, end: number | undefined) {
        // TODO: This works as long as the twilight period has a start or an end, but very near the pole
        // we'd have, e.g. civil twilight all day long, which evaluates as 0.
        // What if we get the solar altitude, and if it's above the minimum for this type of twilight, it lasts all day?
        const end_of_day:number = ($staticData.sun?.solarDayHours ?? 1) * 3600;
        const noon: number = end_of_day / 2;
        let corrected_start:number = 0;
        let corrected_end:number = 0;

        if ((start === undefined || isNaN(start)) && (end === undefined || isNaN(end))) {
            corrected_start = 0;
            corrected_end = 0;
        } else if ((start === undefined || isNaN(start))) {
            corrected_end = end || end_of_day;
            if (corrected_end >= noon) {
                corrected_start = noon;
            } else {
                corrected_start = 0;
            }
        } else if ((end === undefined || isNaN(end))) {
            corrected_start = start;
            if (corrected_start >= noon) {
                corrected_end = end_of_day;
            } else {
                corrected_end = noon;
            }
        } else {
            corrected_start = start;
            corrected_end = end;
        }

        return timeBetween(corrected_start, corrected_end);
    }

    /**
     * Wrapper around timeBetween function to handle days where the sun doesn't rise or set
     */
    function getDaylightLength(sunrise:number|undefined, sunset:number|undefined, solar_midnight_altitude:number): string {
        const end_of_day:number = ($staticData.sun?.solarDayHours ?? 1) * 3600;
        let corrected_sunrise:number;
        let corrected_sunset:number;

        if (sunrise === undefined || isNaN(sunrise)) {
            corrected_sunrise = 0;
        } else {
            corrected_sunrise = sunrise;
        }

        if (sunset === undefined || isNaN(sunset)) {
            if (solar_midnight_altitude > 0) {
                corrected_sunset = end_of_day;
            } else {
                corrected_sunset = 0;
            }
        } else {
            corrected_sunset = sunset;
        }

        return displayTime(corrected_sunset - corrected_sunrise, "%{h}h%{mm}m");
    }
    
</script>

<div class="sunlight">
    <div class="dawn dim-light" use:setNodeIcon={"sun-moon"} title="Dim light before dawn">
        <span class="label">Dim light before dawn</span>
        <span class="time">{getTwilightLength($sunState?.dim_light_dawn, $sunState?.bright_light_dawn)}</span>
    </div>
    <div class="dawn bright-light" use:setNodeIcon={"sunrise"} title="Bright light from dawn until sunrise">
        <span class="label">Bright light from dawn until sunrise</span>
        <span class="time">{getTwilightLength($sunState?.bright_light_dawn, $sunState?.sunrise)}</span>
    </div>
    <div class="daylight" use:setNodeIcon={"sun"} title="Daylight from sunrise to sunset">
        <span class="label">Daylight</span>
        <span class="time">{getDaylightLength($sunState?.sunrise, $sunState?.sunset, $sunState?.solar_midnight_altitude || 0)}</span>
    </div>
    <div class="dusk bright-light" use:setNodeIcon={"sunset"} title="Bright light from sunset to dusk">
        <span class="label">Bright light from sunset to dusk</span>
        <span class="time">{getTwilightLength($sunState?.sunset, $sunState?.bright_light_dusk)}</span>
    </div>
    <div class="dusk dim-light" use:setNodeIcon={"sun-moon"} title="Dim light after dusk">
        <span class="label">Dim light after dusk</span>
        <span class="time">{getTwilightLength($sunState?.bright_light_dusk, $sunState?.dim_light_dusk)}</span>
    </div>
</div>

<style>
    .sunlight {
        display:flex;
        justify-content: space-between;
    }

    .sunlight div {
        padding:3px;
        text-wrap: nowrap;
    }
    
    .sunlight div span {
        float: right;
        margin-left: 2px;
    }
</style>