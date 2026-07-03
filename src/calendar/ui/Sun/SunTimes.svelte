<script lang="ts">
    import { getTypedContext } from "src/calendar/view.utils";
    import type { CalDate } from "src/schemas";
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

    function displayTime(timestamp: number | undefined): string {
        if (timestamp === undefined) {
            return "Not today";
        } else {
            return timeString(timestamp, get(calendar));
        }
    }

    function timeBetween(start: number | undefined, end: number | undefined): string {
        // TODO: This defaults to all day, but it might be a polar night
        const timeDiff = (end ?? $staticData.solarDayHours ?? 1) - (start ?? 0)
        return displayTime(timeDiff);
    }
    
</script>

<ul>
    <li>Astronomical dawn: {displayTime($sunState?.astronomical_dawn)}</li>
    <li>Nautical dawn: {displayTime($sunState?.nautical_dawn)}</li>
    <li>Civil dawn: {displayTime($sunState?.civil_dawn)}</li>
    <li>Sunrise: {displayTime($sunState?.sunrise)}</li>
    <li>Sunset: {displayTime($sunState?.sunset)}</li>
    <li>Civil dusk: {displayTime($sunState?.civil_dusk)}</li>
    <li>Nautical dusk: {displayTime($sunState?.nautical_dusk)}</li>
    <li>Astronomical dusk: {displayTime($sunState?.astronomical_dusk)}</li>
    <li>Day length: {timeBetween($sunState?.sunrise, $sunState?.sunset)}</li>
    <li>Bright light: {timeBetween($sunState?.civil_dawn, $sunState?.civil_dusk)}</li>
    <li>Low-light: {timeBetween($sunState?.nautical_dawn, $sunState?.nautical_dusk)}</li>
</ul>