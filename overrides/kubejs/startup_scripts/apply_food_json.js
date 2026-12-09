// kubejs/startup_scripts/apply_food_json.js
let $FoodDataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
let $FoodProperties = Java.loadClass('net.minecraft.world.food.FoodProperties')
let $FoodBuilder = Java.loadClass('net.minecraft.world.food.FoodProperties$Builder')
let $MobEffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
let $FoodRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
let $FoodRL = Java.loadClass('net.minecraft.resources.ResourceLocation')

ItemEvents.modification(event => {
    let configPath = 'kubejs/config/food_values.json'
    let foodData = JsonIO.read(configPath)

    if (foodData == null) {
        console.info('[FoodConfig] No food_values.json found yet. Load a world first to generate it.')
        return
    }

    let modifiedCount = 0

    foodData.forEach((itemId, values) => {
        if (values == null) return

        let newHunger = Math.floor(Number(values.get('hunger')))
        let newSaturation = Number(values.get('saturation'))
        if (isNaN(newHunger) || isNaN(newSaturation)) return

        let satModifier = newHunger > 0 ? (newSaturation / (2.0 * newHunger)) : 0

        let builder = new $FoodBuilder()
            .nutrition(newHunger)
            .saturationModifier(satModifier)

        let effectsArray = values.get('effects')
        if (effectsArray != null) {
            effectsArray.forEach(eff => {
                let effIdStr = String(eff.get('effect'))
                let duration = Math.floor(Number(eff.get('duration')))
                let amplifier = eff.get('amplifier') != null ? Math.floor(Number(eff.get('amplifier'))) : 0
                let probability = eff.get('probability') != null ? Number(eff.get('probability')) : 1.0

                if (effIdStr && !isNaN(duration) && duration > 0) {
                    let rl = $FoodRL.parse(effIdStr)
                    let holderOpt = $FoodRegistries.MOB_EFFECT.getHolder(rl)

                    if (holderOpt.isPresent()) {
                        let effectHolder = holderOpt.get()
                        builder.effect(() => new $MobEffectInstance(effectHolder, duration, amplifier), probability)
                    } else {
                        console.warn(`[FoodConfig] Unknown mob effect '${effIdStr}' on item '${itemId}'`)
                    }
                }
            })
        }

        let baseFood = builder.build()

        let jsonCanAlwaysEat = values.get('canAlwaysEat')
        let jsonEatSeconds = values.get('eatSeconds')

        event.modify(String(itemId), item => {
            let existing = item.get($FoodDataComponents.FOOD)

            // Fix: String(java.lang.Boolean.FALSE) === 'false', whereas Boolean(javaObject) is always true
            let canAlwaysEat = jsonCanAlwaysEat != null
                ? (String(jsonCanAlwaysEat).toLowerCase() === 'true')
                : (existing != null ? existing.canAlwaysEat() : false)

            let eatSeconds = (jsonEatSeconds != null && !isNaN(Number(jsonEatSeconds)))
                ? Number(jsonEatSeconds)
                : (existing != null ? existing.eatSeconds() : 1.6)

            let usingConvertsTo = existing != null ? existing.usingConvertsTo() : baseFood.usingConvertsTo()

            let finalFood = new $FoodProperties(
                baseFood.nutrition(),
                baseFood.saturation(),
                canAlwaysEat,
                eatSeconds,
                usingConvertsTo,
                baseFood.effects()
            )

            item.set($FoodDataComponents.FOOD, finalFood)
        })
        modifiedCount++
    })

    console.info(`[FoodConfig] Applied custom food values & effects to ${modifiedCount} items from ${configPath}`)
})
