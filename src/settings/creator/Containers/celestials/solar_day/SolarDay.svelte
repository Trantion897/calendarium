<script lang="ts">
    import { getContext } from "svelte";

    const calendar = getContext("store");
    const { staticStore, weekdayStore } = calendar;

    let solarDayHours = $staticStore.solarDayHours;
    let axialTiltDegrees = $staticStore.axialTiltDegrees;
</script>

<div class="setting-item">
    <div class="setting-item-info">
        <div class="setting-item-name">Solar day length</div>
        <div class="setting-item-description">The length of a solar day (i.e. noon to noon) in hours</div>
    </div>
    <div class="setting-item-control">
        <input
            type="number"
            bind:value={solarDayHours}
            on:change={() => {staticStore.setProperty("solarDayHours", solarDayHours)}}
        >
    </div>
</div>

<div class="setting-item">
    <div class="setting-item-info">
        <div class="setting-item-name">Axial tilt</div>
        <div class="setting-item-description">Axial tilt of the planet, in degrees</div>
    </div>
    <div class="setting-item-control">
        <input
            type="number"
            min="-180"
            max="180"
            step="0.01"
            bind:value={axialTiltDegrees}
            on:change={() => {staticStore.setProperty("axialTiltDegrees", axialTiltDegrees)}}
        >
    </div>
</div>