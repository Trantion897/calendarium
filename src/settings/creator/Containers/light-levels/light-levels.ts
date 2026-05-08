import { App, Setting, Notice } from "obsidian";
import type { Calendar } from "src/@types";
import type { LightLevel } from "src/schemas/calendar/light-levels";
import { CalendariumModal } from "src/settings/modals/modal";
import { nanoid } from "src/utils/functions";
import { CLOSE } from "src/utils/icons";

export function getDefaultLightLevel(name?: string) {
    return {
        name: name ?? "Darkness",
        id: nanoid(6),
    };
}

export class CreateLightLevelModal extends CalendariumModal {
    saved = false;
    lightLevel: LightLevel = {
        name: "",
        id: nanoid(6),
    };
    editing: boolean;
    infoEl: HTMLDivElement;
    constructor(app: App, public calendar: Calendar, lightLevel?: LightLevel) {
        super(app);
        if(lightLevel) {
            this.lightLevel = { ...lightLevel };
            this.editing = true;
        }
        this.containerEl.addClass("calendarium-create-light-level")
    }

    async display(): Promise<void> {
        this.contentEl.empty();
        this.contentEl.createEl("h3" , {
            text: this.editing ? "Edit light level" : "New light level",
        });

        this.infoEl = this.contentEl.createDiv("light-level-info");
        this.buildInfo();

        new Setting(this.contentEl)
            .addButton((b) => {
                b.setButtonText("Save")
                    .setCta()
                    .onClick(() => {
                        if (!this.lightLevel.name?.length) {
                            new Notice("The light level must have a name.");
                            return;
                        }
                        this.saved = true;
                        this.close();
                    });
            })
            .addExtraButton((b) => {
                b.setIcon(CLOSE)
                    .setTooltip("Cancel")
                    .onClick(() => this.close());
            })
    }

    buildInfo() {
        this.infoEl.empty();

        new Setting(this.infoEl).setName("Name").addText((t) => {
            t.setValue(this.lightLevel.name).onChange((v) => {
                this.lightLevel.name = v;
            });
        });
    }
    
    async onOpen() {
        await this.display();
    }
}