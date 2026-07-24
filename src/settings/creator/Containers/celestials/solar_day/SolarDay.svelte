<script lang="ts">
    import TextComponent from "src/settings/creator/Settings/TextComponent.svelte";
    import Details from "../../../Utilities/Details.svelte";
    import { getContext } from "svelte";
    import { DEFAULT_CALENDAR } from "src/settings/settings.constants";

    const calendar = getContext("store");
    const { staticStore, weekdayStore } = calendar;
</script>

<Details
    name={"Sun"}
    alwaysOpen={true}
>
    <div class="calendarium-info">
        <TextComponent
            name={"Solar day length"}
            desc={"The length of a solar day (i.e. noon to noon) in hours"}
            value={$staticStore.sun?.solarDayHours || 0}
            type="number"
            on:blur={(evt) => {$staticStore.sun = {...$staticStore.sun, solarDayHours: evt.detail}}}
        />

        <TextComponent
            name={"Bright light angle"}
            desc={"The minimum angle of the sun above the horizon to provide bright light, in degrees"}
            value={$staticStore.sun?.brightLightAngle || 0}
            type="number"
            min=-90
            max=90
            on:blur={(evt) => {$staticStore.sun = {...$staticStore.sun, brightLightAngle: evt.detail}}}
        />

        <TextComponent
            name={"Dim light angle"}
            desc={"The minimum angle of the sun above the horizon to provide dim light, in degrees"}
            value={$staticStore.sun?.dimLightAngle || 0}
            type="number"
            min=-90
            max=90
            on:blur={(evt) => {$staticStore.sun = {...$staticStore.sun, dimLightAngle: Number(evt.detail)}}}
        />

        <TextComponent
            name={"Axial tilt"}
            desc={"Axial tilt of the planet, in degrees"}
            value={$staticStore.sun?.axialTiltDegrees || 0}
            type="number"
            min=-180
            max=180
            step=0.01
            on:blur={(evt) => {$staticStore.sun = {...$staticStore.sun, axialTiltDegrees: Number(evt.detail)}}}
        />
    </div>
</Details>
