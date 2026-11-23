<script lang="ts">
    import type { Location } from "src/schemas/calendar/locations";
    import SettingItem from "../../Settings/SettingItem.svelte";

    export let item: Location;
</script>

<div class="location">
    <SettingItem>
        <div slot="name">
            <span class="location-name">{item.name}
                {#if item.latitude !== undefined && item.longitude !== undefined} ({item.latitude}, {item.longitude}){/if}
            </span>
        </div>
    </SettingItem>
</div>
