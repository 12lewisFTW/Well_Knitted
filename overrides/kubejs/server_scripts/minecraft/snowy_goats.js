// kubejs/server_scripts/minecraft/snowy_goats.js

const SNOW_REGROW_TICKS = 2400; // 2 minutes (20 ticks * 60 seconds * 2)

// Ensure the scoreboard team exists when server scripts load
ServerEvents.loaded(event => {
    event.server.runCommandSilent('team add snowy_goat');
});

function isSnowyEnvironment(level, pos) {
    const biomeHolder = level.getBiome(pos);
    return biomeHolder.is('c:is_snowy') || biomeHolder.value().coldEnoughToSnow(pos);
}

function setSnowCoat(goat, hasSnow) {
    const uuidStr = goat.uuid.toString();
    if (hasSnow) {
        goat.tags.add('kubejs:has_snow');
        goat.server.runCommandSilent('team add snowy_goat "snowy_goat"');
        goat.server.runCommandSilent(`team join snowy_goat ${uuidStr}`);
    } else {
        goat.tags.remove('kubejs:has_snow');
        goat.server.runCommandSilent(`team leave ${uuidStr}`);
    }
}


function playRegrowEffects(level, goat) {
    const dim = level.dimension.toString();
    const x = goat.x.toFixed(2);
    const y = (goat.y + 0.7).toFixed(2);
    const z = goat.z.toFixed(2);

    level.server.runCommandSilent(`execute in ${dim} run playsound minecraft:block.snow.place neutral @a ${x} ${y} ${z} 0.8 1.2`);
    level.server.runCommandSilent(`execute in ${dim} run particle minecraft:snowflake ${x} ${y} ${z} 0.4 0.4 0.4 0.02 15`);
}

// Helper to find a goat by its UUID string safely in KubeJS 21.1
function findGoatByUuidString(server, uuidStr) {
    let found = null;
    server.entities.forEach(e => {
        if (e.type === 'minecraft:goat' && e.uuid.toString() === uuidStr) {
            found = e;
        }
    });
    return found;
}

function scheduleSnowRegrowth(server, goat) {
    const uuidStr = goat.uuid.toString();

    // Prevent duplicate timers on the same goat
    if (goat.tags.contains('kubejs:regrow_scheduled')) return;
    goat.tags.add('kubejs:regrow_scheduled');

    server.scheduleInTicks(SNOW_REGROW_TICKS, callback => {
        // Use the live entity if still loaded, otherwise look it up by UUID string
        const targetGoat = (goat && goat.isAlive() && !goat.isRemoved())
            ? goat
            : findGoatByUuidString(server, uuidStr);

        if (!targetGoat || !targetGoat.isAlive()) return;
        if (targetGoat.tags.contains('kubejs:has_snow')) {
            targetGoat.tags.remove('kubejs:regrow_scheduled');
            return;
        }

        if (isSnowyEnvironment(targetGoat.level, targetGoat.blockPosition())) {
            targetGoat.tags.remove('kubejs:regrow_scheduled');
            setSnowCoat(targetGoat, true);
            playRegrowEffects(targetGoat.level, targetGoat);
        } else {
            // Not in a snowy biome yet: re-check every 10 seconds (200 ticks)
            server.scheduleInTicks(200, retry => {
                const retryGoat = (targetGoat && targetGoat.isAlive() && !targetGoat.isRemoved())
                    ? targetGoat
                    : findGoatByUuidString(server, uuidStr);

                if (!retryGoat || !retryGoat.isAlive()) return;
                if (retryGoat.tags.contains('kubejs:has_snow')) {
                    retryGoat.tags.remove('kubejs:regrow_scheduled');
                    return;
                }

                if (isSnowyEnvironment(retryGoat.level, retryGoat.blockPosition())) {
                    retryGoat.tags.remove('kubejs:regrow_scheduled');
                    setSnowCoat(retryGoat, true);
                    playRegrowEffects(retryGoat.level, retryGoat);
                } else {
                    retry.reschedule(200);
                }
            });
        }
    });
}

// 1. Spawn Check & Chunk Reload Resume
EntityEvents.spawned('minecraft:goat', event => {
    const goat = event.entity;
    const level = event.level;
    if (!goat || !level) return;

    if (goat.tags.contains('kubejs:variant_checked')) {
        if (goat.tags.contains('kubejs:snowy_goat') && !goat.tags.contains('kubejs:has_snow')) {
            // Clear stale lock tag on chunk reload so the timer can be re-scheduled
            goat.tags.remove('kubejs:regrow_scheduled');
            scheduleSnowRegrowth(level.server, goat);
        }
        return;
    }

    goat.tags.add('kubejs:variant_checked');

    if (isSnowyEnvironment(level, goat.blockPosition())) {
        goat.tags.add('kubejs:snowy_goat');
        setSnowCoat(goat, true);
    }
});

ItemEvents.entityInteracted(event => {
    if (event.hand != 'MAIN_HAND') return;

    const goat = event.target;
    const player = event.player;
    const item = event.item;
    const level = event.level;

    // Only allow items tagged #minecraft:shovels
    if (!item.hasTag('minecraft:shovels')) return;
    if (!goat || goat.type !== 'minecraft:goat') return;
    if (!goat.tags.contains('kubejs:has_snow')) return;

    setSnowCoat(goat, false);

    // Drop 1-3 snow layers
    const dropCount = Math.floor(Math.random() * 3) + 1;
    goat.block.popItem(`${dropCount}x minecraft:snow`);

    // Snow break sound & particles (removed sheep shear sound)
    const dim = level.dimension.toString();
    const x = goat.x.toFixed(2);
    const y = (goat.y + 0.7).toFixed(2);
    const z = goat.z.toFixed(2);

    level.server.runCommandSilent(`execute in ${dim} run playsound minecraft:block.snow.break block @a ${x} ${y} ${z} 1.0 1.0`);
    level.server.runCommandSilent(`execute in ${dim} run particle minecraft:item{item:{id:"minecraft:snow_block",count:1}} ${x} ${y} ${z} 0.35 0.35 0.35 0.1 20`);
    level.server.runCommandSilent(`execute in ${dim} run particle minecraft:snowflake ${x} ${y} ${z} 0.4 0.4 0.4 0.05 15`);

    player.swing('MAIN_HAND', true);
    if (!player.isCreative()) {
        item.hurtAndBreak(1, player, player.getEquipmentSlotForItem(item));
    }

    scheduleSnowRegrowth(level.server, goat);

    event.cancel();
});
