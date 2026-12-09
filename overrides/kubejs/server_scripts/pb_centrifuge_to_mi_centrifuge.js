ServerEvents.recipes(event => {
    // Helper to resolve an output item/tag into a valid concrete item string for MI .itemOut()
    function resolveOutputStack(obj) {
        if (!obj) return null
        if (typeof obj === 'string') {
            if (obj.startsWith('#')) {
                let firstItem = Ingredient.of(obj).first
                return firstItem.isEmpty() ? null : firstItem.id
            }
            return Item.exists(obj) ? obj : null
        }

        if (obj.tag) {
            let firstItem = Ingredient.of(`#${obj.tag}`).first
            return firstItem.isEmpty() ? null : firstItem.id
        }

        let id = obj.id || (typeof obj.item === 'string' ? obj.item : null)
        if (!id && obj.item && typeof obj.item === 'object') {
            return resolveOutputStack(obj.item)
        }
        if (!id) return null

        if (id.startsWith('#')) {
            let firstItem = Ingredient.of(id).first
            return firstItem.isEmpty() ? null : firstItem.id
        }

        if (!Item.exists(id)) return null

        if (obj.components) {
            let comps = Object.entries(obj.components)
                .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
                .join(',')
            return `${id}[${comps}]`
        }
        return id
    }

    // 1. Vanilla Honeycomb -> Honey + Wax
    event.recipes.modern_industrialization.centrifuge(8, 100)
        .itemIn('minecraft:honeycomb')
        .itemOut('productivebees:wax')
        .fluidOut('productivebees:honey', 100)

    // 2. Dynamically convert all Productive Bees centrifuge recipes
    event.forEachRecipe({ type: 'productivebees:centrifuge' }, recipe => {
        let json = JSON.parse(recipe.json.toString())
        let ing = json.ingredient
        if (!ing) return

        // Convert NeoForge component ingredient JSON to KubeJS 1.21 string syntax
        let itemInput
        if (ing.type === 'productivebees:component' && ing.components) {
            let itemId = Array.isArray(ing.items) ? ing.items[0] : ing.items
            if (!Item.exists(itemId)) return
            let comps = Object.entries(ing.components)
                .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
                .join(',')
            itemInput = `${itemId}[${comps}]`
        } else if (ing.tag) {
            if (Ingredient.of(`#${ing.tag}`).isEmpty()) return
            itemInput = `#${ing.tag}`
        } else {
            let rawId = ing.item || ing.id || (typeof ing === 'string' ? ing : null)
            if (!rawId || !Item.exists(rawId)) return
            itemInput = rawId
        }

        // Collect valid Item Outputs
        let validItems = []
        if (json.outputs) {
            json.outputs.forEach(out => {
                let itemStr = resolveOutputStack(out.item || out)
                if (!itemStr) return

                let count = out.max || out.min || out.count || (out.item && out.item.count) || 1
                let chance = out.chance !== undefined ? out.chance : 1.0
                validItems.push({ stack: `${count}x ${itemStr}`, chance: chance })
            })
        }

        // Collect valid Fluid Output (ignore minecraft:empty)
        let validFluid = null
        if (json.fluid) {
            let fluidId = json.fluid.fluid || json.fluid.id
            let amount = json.fluid.amount || 100
            if (fluidId && fluidId !== 'minecraft:empty' && Fluid.exists(fluidId) && amount > 0) {
                validFluid = { id: fluidId, amount: amount }
            }
        } else if (Fluid.exists('productivebees:honey')) {
            validFluid = { id: 'productivebees:honey', amount: 100 }
        }

        // Skip recipe completely if it has no valid item or fluid outputs
        if (validItems.length === 0 && !validFluid) return

        // Build the MI Centrifuge recipe: 8 EU/t, 100 ticks (5 seconds)
        let miRecipe = event.recipes.modern_industrialization.centrifuge(8, 100)
            .itemIn(itemInput)

        validItems.forEach(item => {
            if (item.chance < 1.0) {
                miRecipe.itemOut(item.stack, item.chance)
            } else {
                miRecipe.itemOut(item.stack)
            }
        })

        if (validFluid) {
            miRecipe.fluidOut(validFluid.id, validFluid.amount)
        }
    })
})
