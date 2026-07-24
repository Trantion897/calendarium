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
    <div class="dawn dim-light" use:setNodeIcon={"sun-dim"} title="Dim light before dawn">
        <span class="label">Dim light before dawn</span>
        <span class="time">{timeBetween($sunState?.dim_light_dawn, $sunState?.bright_light_dawn)}</span>
    </div>
    <div class="dawn bright-light" use:setNodeIcon={"sunrise"} title="Bright light from dawn until sunrise">
        <span class="label">Bright light from dawn until sunrise</span>
        <span class="time">{timeBetween($sunState?.bright_light_dawn, $sunState?.sunrise)}</span>
    </div>
    <div class="daylight" use:setNodeIcon={"sun"} title="Daylight from sunrise to sunset">
        <span class="label">Daylight</span>
        <span class="time">{timeBetween($sunState?.sunrise, $sunState?.sunset)}</span>
    </div>
    <div class="dusk bright-light" use:setNodeIcon={"sunset"} title="Bright light from sunset to dusk">
        <span class="label">Bright light from sunset to dusk</span>
        <span class="time">{timeBetween($sunState?.sunset, $sunState?.bright_light_dusk)}</span>
    </div>
    <div class="dusk dim-light" use:setNodeIcon={"sun-dim"} title="Dim light after dusk">
        <span class="label">Dim light after dusk</span>
        <span class="time">{timeBetween($sunState?.bright_light_dusk, $sunState?.dim_light_dusk)}</span>
    </div>
</div>

<style>
    .sunlight {
        display:flex;
        border: 1px solid #ccc;
        border-radius: 3px;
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