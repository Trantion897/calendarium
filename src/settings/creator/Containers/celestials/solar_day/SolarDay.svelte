<script lang="ts">
    import { getContext } from "svelte";

    const calendar = getContext("store");
    const { staticStore, weekdayStore } = calendar;

    let solarDayHours = $staticStore.solarDayHours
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