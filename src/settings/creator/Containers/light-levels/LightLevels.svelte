<script lang="ts">
    import { getContext } from "svelte";
    import { ExtraButtonComponent, Platform } from "obsidian";

    import Details from "../../Utilities/Details.svelte";
    import ToggleComponent from "../../Settings/ToggleComponent.svelte";
    import NoExistingItems from "../../Utilities/NoExistingItems.svelte";
    
    import AddNew from "../../Utilities/AddNew.svelte";
    import { CreateLightLevelModal, getDefaultLightLevel } from "./light-levels";
    import type { LightLevel } from "src/schemas/calendar/light-levels";
    import LightLevelEditor from "./LightLevelEditor.svelte";

    const calendar = getContext("store");
    const plugin = getContext("plugin");
    const { lightLevelStore, displayLightLevel } = calendar;

    const deleteLightLevel = (item: LightLevel) => {
        lightLevelStore.delete(item.id);
    };

    const add = (level?: LightLevel) => {
        const modal = new CreateLightLevelModal(plugin.app, $calendar, level);
        modal.onClose = () => {
            if (!modal.saved) return;
            if (modal.editing && level) {
                lightLevelStore.update(level.id, { ...modal.lightLevel });
            } else {
                lightLevelStore.add({ ...modal.lightLevel });
            }
        };
        modal.open();
    };

</script>

<Details
    name={"Light levels"}
    open={Platform.isDesktop}
>
    <ToggleComponent
        name={"Display light level"}
        desc={"Display light level by default when viewing this calendar."}
        value={$displayLightLevel || false}
        on:click={() => ($displayLightLevel = !$displayLightLevel)}
    />

    {#if !$lightLevelStore || !$lightLevelStore.length}
        <NoExistingItems message={"Create a new light level to see it here."} />
    {:else}
        <div class="existing-items">
            {#each $lightLevelStore as lightLevel}
                <LightLevelEditor
                    {lightLevel}
                    on:edit={() => add(lightLevel)}
                    on:delete={() => deleteLightLevel(lightLevel)}
                />
            {/each}
        </div>
    {/if}

    <AddNew on:add={(evt) => add(getDefaultLightLevel(evt.detail))} />

</Details>
