// kubejs/server_scripts/pm_foundry_to_mi_melter.js

ServerEvents.recipes(event => {
    const DEFAULT_EU = 8
    const DEFAULT_DURATION = 100

    // Add any item IDs ('modid:item') or tags ('#c:ores') you want to block
    const BLACKLIST_INPUTS = [
        'immersiveengineering:raw_aluminum',
        'immersiveengineering:raw_block_aluminum',
        '#c:ores/aluminum'
    ]

    // Pre-build a single KubeJS Ingredient containing all blacklisted items/tags
    const blockedIngredient = Ingredient.of(BLACKLIST_INPUTS)

    event.forEachRecipe({ type: 'productivemetalworks:item_melting' }, recipe => {
        let json = JSON.parse(recipe.json.toString())
        let ingredient = json.ingredient
        let results = json.result

        if (!ingredient || !results || results.length === 0) return

        // Convert raw JSON ingredient to a clean string/tag so KubeJS & MI parse it reliably
        let cleanInput = ingredient
        if (typeof ingredient === 'object') {
            if (ingredient.tag) {
                cleanInput = `#${ingredient.tag}`
            } else if (ingredient.item) {
                cleanInput = ingredient.item
            } else if (ingredient.type === 'productivebees:component' || ingredient.type === 'neoforge:components') {
                let itemId = Array.isArray(ingredient.items) ? ingredient.items[0] : ingredient.items
                if (itemId && ingredient.components) {
                    let compParts = Object.entries(ingredient.components).map(([key, val]) => `${key}=${JSON.stringify(val)}`)
                    cleanInput = `${itemId}[${compParts.join(',')}]`
                }
            }
        }

        // 1. Direct string/tag match (catches exact item IDs, component items, and empty tags)
        let baseItemId = typeof cleanInput === 'string' ? cleanInput.split('[')[0] : ''
        if (BLACKLIST_INPUTS.includes(cleanInput) || BLACKLIST_INPUTS.includes(baseItemId)) return

        // 2. Tag/Item overlap match (e.g., blocks 'minecraft:iron_block' even if the recipe uses '#c:storage_blocks/iron')
        try {
            let recipeIng = Ingredient.of(cleanInput)
            if (recipeIng.itemIds.some(id => blockedIngredient.test(id))) return
        } catch (err) {
            console.warn(`Skipped melter recipe ${recipe.id}: ${err}`)
            return
        }

        let duration = json.melting_time ? json.melting_time : DEFAULT_DURATION
        let miRecipe = null

        try {
            miRecipe = event.recipes.modern_industrialization.melter(DEFAULT_EU, duration)
                .itemIn(cleanInput)

            results.forEach(fluidStack => {
                if (fluidStack.id && fluidStack.amount) {
                    miRecipe.fluidOut(fluidStack.id, fluidStack.amount)
                }
            })
        } catch (err) {
            console.warn(`Skipped melter recipe ${recipe.id}: ${err}`)
        }
    })
})
