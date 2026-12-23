import { world } from "@minecraft/server";

world.afterEvents.worldLoad.subscribe(() => {
    world.gameRules.doImmediateRespawn = true;
});
