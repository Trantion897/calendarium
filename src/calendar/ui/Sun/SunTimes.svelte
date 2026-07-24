<script lang="ts">
    import { setNodeIcon } from "@javalent/utilities";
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

    function displayTime(timestamp: number | undefined, format?: string): string {
        if (timestamp === undefined) {
            return "Not today";
        } else {
            return timeString(timestamp, get(calendar), format);
        }
    }

    function timeBetween(start: number | undefined, end: number | undefined): string {
        // TODO: This defaults to all day, but it might be a polar night
        const timeDiff = (end ?? $staticData.sun?.solarDayHours ?? 1) - (start ?? 0)
        return displayTime(timeDiff, "%{h}h%{mm}m");
    }
    
</script>

<div class="sunlight">
    <div style="flex: 1;">
        <div class="dawn dim-light" use:setNodeIcon={"sun-dim"}>
            Dim light pre-dawn: {timeBetween($sunState?.dim_light_dawn, $sunState?.bright_light_dawn)}
        </div>
        <div class="dawn bright-light" use:setNodeIcon={"sunrise"}>
            Bright light dawn: {timeBetween($sunState?.bright_light_dawn, $sunState?.sunrise)}
        </div>
        <div class="daylight" use:setNodeIcon={"sun"}>
            Daylight: {timeBetween($sunState?.sunrise, $sunState?.sunset)}
        </div>
        <div class="dusk bright-light" use:setNodeIcon={"sunset"}>
            Bright light dusk: {timeBetween($sunState?.sunset, $sunState?.bright_light_dusk)}
        </div>
        <div class="dusk dim-light" use:setNodeIcon={"sun-dim"}>
            Dim light post-dusk: {timeBetween($sunState?.bright_light_dusk, $sunState?.dim_light_dusk)}
        </div>
    </div>
</div>
