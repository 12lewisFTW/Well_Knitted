// kubejs/server_scripts/casting_in_solidifier.js

ServerEvents.recipes(event => {
    const DEFAULT_EU = 8
    const MIN_DURATION = 20

    // Custom non-consumed casts for recipes that don't have one
    const DEFAULT_TABLE_CAST = 'kubejs:casting_pane'
    const DEFAULT_BASIN_CAST = 'kubejs:casting_block'

    // Optional: Add any specific cast items, output items, or tags to skip
    const BLACKLIST_ITEMS = [
        '#silentgear:parts',
        '#silentgear:blueprints',
        '#silentgear:templates'
    ]
    const blockedIngredient = Ingredient.of(BLACKLIST_ITEMS)

    function parseIngredient(ing) {
        if (!ing) return null
        if (Array.isArray(ing)) {
            return ing.length > 0 ? parseIngredient(ing[0]) : null
        }
        if (typeof ing === 'object') {
            if (ing.tag) return `#${ing.tag}`
            if (ing.item) return ing.item
            if (ing.type === 'productivebees:component' || ing.type === 'neoforge:components') {
                let itemId = Array.isArray(ing.items) ? ing.items[0] : ing.items
                if (itemId && ing.components) {
                    let compParts = Object.entries(ing.components).map(([key, val]) => `${key}=${JSON.stringify(val)}`)
                    return `${itemId}[${compParts.join(',')}]`
                }
            }
        }
        return typeof ing === 'string' ? ing : null
    }

    // Helper to detect Silent Gear dynamic tool/armor parts via tags or data components
    function isSilentGearPart(itemId, components) {
        if (!itemId) return false

        // 1. Check if the output has Silent Gear material/part components (catches Uru Metal & custom parts)
        if (components) {
            let compKeys = Object.keys(components)
            if (compKeys.some(k => k.startsWith('silentgear:'))) return true
        }

        // 2. If it's a tag (e.g., #c:nuggets), check if it's a silentgear tag or contains silentgear parts
        if (itemId.startsWith('#')) {
            if (itemId.startsWith('#silentgear:parts') || itemId.startsWith('#silentgear:gear')) return true
            try {
                return Ingredient.of(itemId).stacks.some(stack =>
                    stack.hasTag('silentgear:parts') || stack.hasTag('silentgear:gear')
                )
            } catch (e) {
                return false
            }
        }

        // 3. Otherwise it's a regular item ID—strip components and check its tags
        let baseId = itemId.split('[')[0]
        try {
            let itemObj = Item.of(baseId)
            if (itemObj.hasTag('silentgear:parts') || itemObj.hasTag('silentgear:gear')) return true
        } catch (e) {}

        return false
    }

    ['productivemetalworks:item_casting', 'productivemetalworks:block_casting'].forEach(recipeType => {
        event.forEachRecipe({ type: recipeType }, recipe => {
            let json = JSON.parse(recipe.json.toString())
            let fluid = json.fluid
            let result = json.result

            if (!fluid || !fluid.amount || !result || !result.id) return

            // Skip Silent Gear dynamic tool/armor parts (preserves Crimson Iron, Tyrian Steel, Uru Metal ingots/blocks)
            if (isSilentGearPart(result.id, result.components)) return

            let cleanCast = parseIngredient(json.cast)

            // Also skip if the cast itself is a Silent Gear tool/armor part (e.g., pouring Uru Metal over an Unobtainium part)
            if (cleanCast && isSilentGearPart(cleanCast, null)) return

            let outputCount = result.count ? result.count : 1
            let cleanOutput = result.id
            if (result.components) {
                let outCompParts = Object.entries(result.components).map(([key, val]) => `${key}=${JSON.stringify(val)}`)
                cleanOutput = `${result.id}[${outCompParts.join(',')}]`
            }

            if (BLACKLIST_ITEMS.length > 0) {
                if (BLACKLIST_ITEMS.includes(result.id) || (cleanCast && BLACKLIST_ITEMS.includes(cleanCast))) return
                try {
                    if (Ingredient.of(result.id).itemIds.some(id => blockedIngredient.test(id))) return
                    if (cleanCast && Ingredient.of(cleanCast).itemIds.some(id => blockedIngredient.test(id))) return
                } catch (e) {}
            }

            // Determine cast item and consumption chance
            let finalCast = cleanCast
            let consumeChance = json.consume_cast === true ? 1.0 : 0.0

            if (!finalCast) {
                finalCast = (recipeType === 'productivemetalworks:block_casting')
                    ? DEFAULT_BASIN_CAST
                    : DEFAULT_TABLE_CAST
                consumeChance = 0.0
            }

            let duration = json.cooling_time
                ? json.cooling_time
                : Math.max(MIN_DURATION, Math.round(fluid.amount / 2))

            let miRecipe = null

            try {
                miRecipe = event.recipes.modern_industrialization.solidifier(DEFAULT_EU, duration)
                    .itemOut(cleanOutput, outputCount)
                    .itemIn(finalCast, consumeChance)

                if (fluid.fluid) {
                    miRecipe.fluidIn(fluid.fluid, fluid.amount)
                } else if (fluid.tag) {
                    let tagFluids = Fluid.getTypes().filter(f => Fluid.of(f).hasTag(fluid.tag))
                    if (tagFluids.length > 0) {
                        miRecipe.fluidIn(tagFluids[0], fluid.amount)
                    } else {
                        return
                    }
                }
            } catch (err) {
                console.warn(`Skipped solidifier recipe ${recipe.id}: ${err}`)
            }
        })
    })
})
