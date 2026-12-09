// priority: -200

ServerEvents.recipes(event => {
    const MOLTEN_WAX = 'productivemetalworks:molten_wax'
    const WAX_AMOUNT = 10 // 10 mB per block

    if (!Fluid.exists(MOLTEN_WAX)) {
        console.warn(`[Copper Waxing] Target fluid ${MOLTEN_WAX} does not exist! Check fluid ID with F3+H.`)
        return
    }

    function isWaxableCopperItem(id) {
        return id.includes('waxed_') && (id.includes('copper') || id.includes('lightning_rod'))
    }

    // 1. Remove ALL existing MI Mixer recipes that output a waxed copper block or lightning rod
    event.forEachRecipe({ type: 'modern_industrialization:mixer' }, recipe => {
        let outId = recipe.originalRecipeResult ? recipe.originalRecipeResult.id : ''
        if (isWaxableCopperItem(outId)) {
            recipe.remove()
        }
    })

    // 2. Register one clean MI Mixer recipe (2 EU/t, 100 ticks, 10 mB Molten Wax)
    //    for every waxed copper item & lightning rod across Vanilla, Vanilla Backport, Create, Supplementaries, etc.
    let added = new Set()
    Item.getList().forEach(itemStack => {
        let waxedId = itemStack.id
        if (!isWaxableCopperItem(waxedId)) return
        if (added.has(waxedId)) return

        let unwaxedId = waxedId.replace('waxed_', '')
        if (!Item.exists(unwaxedId)) return

        event.recipes.modern_industrialization.mixer(2, 50)
            .itemIn(unwaxedId)
            .fluidIn(MOLTEN_WAX, WAX_AMOUNT)
            .itemOut(waxedId)

        added.add(waxedId)
    })
})
