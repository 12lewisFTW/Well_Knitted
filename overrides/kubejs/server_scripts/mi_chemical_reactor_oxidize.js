// priority: -200

ServerEvents.recipes(event => {
    const OXYGEN_FLUID = 'modern_industrialization:oxygen'
    const OXYGEN_AMOUNT = 10 // 100 mB Oxygen per oxidation stage
    const EU_PER_TICK = 8
    const DURATION_TICKS = 50

    if (!Fluid.exists(OXYGEN_FLUID)) {
        console.warn(`[Copper Oxidation] Fluid ${OXYGEN_FLUID} does not exist!`)
        return
    }

    // Track existing MI Chemical Reactor outputs to prevent duplicates
    let existingOutputs = new Set()
    event.forEachRecipe({ type: 'modern_industrialization:chemical_reactor' }, recipe => {
        let outId = recipe.originalRecipeResult ? String(recipe.originalRecipeResult.id) : ''
        if (outId) existingOutputs.add(outId)
    })

    // Helper: finds the previous oxidation stage item ID for both unwaxed and waxed variants
    function getPreviousOxidationStage(id) {
        let strId = String(id)
        if (!strId.includes('copper') && !strId.includes('lightning_rod')) return null

        let parts = strId.split(':')
        let ns = parts[0]
        let path = parts[1]

        // Track whether this item is waxed, and strip "waxed_" temporarily to parse the oxidation stage
        let isWaxed = path.startsWith('waxed_')
        let cleanPath = isWaxed ? path.substring('waxed_'.length) : path
        let prevCleanPath = null

        if (cleanPath.startsWith('exposed_')) {
            prevCleanPath = cleanPath.substring('exposed_'.length)
        } else if (cleanPath.startsWith('weathered_')) {
            prevCleanPath = 'exposed_' + cleanPath.substring('weathered_'.length)
        } else if (cleanPath.startsWith('oxidized_')) {
            prevCleanPath = 'weathered_' + cleanPath.substring('oxidized_'.length)
        } else {
            return null
        }

        // Re-apply "waxed_" prefix if the target item was waxed
        let prevPath = isWaxed ? ('waxed_' + prevCleanPath) : prevCleanPath

        // Check same namespace first (e.g. create:waxed_exposed_copper_shingles -> create:waxed_copper_shingles)
        let sameNsId = `${ns}:${prevPath}`
        if (Item.exists(sameNsId)) return sameNsId

        // Fallback to minecraft namespace (e.g. vanillabackport:waxed_exposed_lightning_rod -> minecraft:waxed_lightning_rod)
        let mcId = `minecraft:${prevPath}`
        if (Item.exists(mcId)) return mcId

        return null
    }

    // Generate MI Chemical Reactor recipes for all unwaxed & waxed oxidation transitions
    Item.getList().forEach(itemStack => {
        let targetId = String(itemStack.id)
        if (existingOutputs.has(targetId)) return

        let sourceId = getPreviousOxidationStage(targetId)
        if (!sourceId) return

        event.recipes.modern_industrialization.chemical_reactor(EU_PER_TICK, DURATION_TICKS)
            .itemIn(sourceId)
            .fluidIn(OXYGEN_FLUID, OXYGEN_AMOUNT)
            .itemOut(targetId)

        existingOutputs.add(targetId)
    })
})
