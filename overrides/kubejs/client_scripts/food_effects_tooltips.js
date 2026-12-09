(() => {
    const $DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents');
    const $ItemTooltipEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.ItemTooltipEvent');
    const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority');

    function toRoman(num) {
        if (num <= 1) return '';
        const lookup = [
            [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
            [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
            [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
        ];
        let result = '';
        for (let [value, symbol] of lookup) {
            while (num >= value) {
                result += symbol;
                num -= value;
            }
        }
        return ` ${result}`;
    }

    function formatDuration(ticks) {
        if (ticks === -1) return '∞';
        let totalSeconds = Math.floor(ticks / 20);
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        let paddedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
        return `${minutes}:${paddedSeconds}`;
    }

    NativeEvents.onEvent($EventPriority.LOWEST, $ItemTooltipEvent, event => {
        let stack = event.getItemStack();
        let food = stack.get($DataComponents.FOOD);
        if (!food) return;

        let effects = food.effects();
        let canAlwaysEat = food.canAlwaysEat();
        let eatSeconds = Math.round(food.eatSeconds() * 100) / 100;
        let hasCustomEatTime = eatSeconds !== 1.6;

        // Skip items that have no effects, normal eat speed (1.6s), and cannot be eaten while full
        if (effects.isEmpty() && !canAlwaysEat && !hasCustomEatTime) return;

        let tooltip = event.getToolTip();
        if (tooltip.isEmpty()) return;

        // Keep line 0 (the item's display name) and remove everything after it
        let itemName = tooltip.get(0);
        tooltip.clear();
        tooltip.add(itemName);

        // Display eating properties
        if (hasCustomEatTime || canAlwaysEat) {
            if (hasCustomEatTime) {
                let speedColor = eatSeconds < 1.6 ? Text.green : Text.yellow;
                tooltip.add(Text.gray('TTC: ').append(speedColor(`${eatSeconds}s`)));
            }
            if (canAlwaysEat) {
                tooltip.add(Text.aqua('Can Always Be Consumed'));
            }
        }

        // Display formatted effects if present
        if (!effects.isEmpty()) {
            tooltip.add(Text.gold('Applies Effects:'));

            effects.forEach(possibleEffect => {
                let effectInstance = possibleEffect.effect();
                let mobEffect = effectInstance.getEffect().value();
                let effectName = mobEffect.getDisplayName().getString();
                let roman = toRoman(effectInstance.getAmplifier() + 1);
                let duration = formatDuration(effectInstance.getDuration());
                let chance = Math.round(possibleEffect.probability() * 100);

                let line = `• ${effectName}${roman} (${duration})`;
                if (chance < 100) {
                    line += ` - ${chance}%`;
                }

                let coloredText = mobEffect.isBeneficial() ? Text.blue(line) : Text.red(line);
                tooltip.add(coloredText);
            });
        }

        // Re-add vanilla Advanced Tooltips (F3 + H) item ID and component count
        if (event.getFlags().isAdvanced()) {
            tooltip.add(Text.darkGray(stack.id));
            let componentCount = stack.getComponents().size();
            if (componentCount > 0) {
                tooltip.add(Text.darkGray(`${componentCount} component(s)`));
            }
        }
    });
})();
