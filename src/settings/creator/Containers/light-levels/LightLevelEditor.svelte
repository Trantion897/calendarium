<script lang="ts">
    import { ExtraButtonComponent } from "obsidian";
    import type { LightLevel } from "src/schemas/calendar/light-levels";
    import { TRASH, EDIT } from "src/utils/icons";
    import { createEventDispatcher } from "svelte";

    const trash = (node: HTMLElement) => {
        new ExtraButtonComponent(node).setIcon(TRASH).setTooltip("Delete");
    };
    const edit = (node: HTMLElement) => {
        new ExtraButtonComponent(node).setIcon(EDIT).setTooltip("Edit");
    };

    export let lightLevel: LightLevel

    const dispatch = createEventDispatcher<{ edit: null; delete: null }>();
    
</script>

<div class="light-level">
    <div class="light-level-info">
        <span class="setting-item-name">
            {lightLevel.name}
        </span>
    </div>
    <div class="icons">
        <div class="icon" use:edit on:click={() => dispatch("edit")} />
        <div class="icon" use:trash on:click={() => dispatch("delete")} />
    </div>
</div>