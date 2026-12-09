ServerEvents.recipes(event => {
    event.remove([{output:'industrialforegoing:ore_laser_base'}])
    event.remove([
        {id: 'railcraft:bronze_ingot_crafted_with_ingots'},
        {id: 'silentgear:crimson_steel_ingot'},
        {id: 'silentgear:azure_electrum_ingot'},
        {id: 'modern_industrialization:materials/blast_furnace/steel'},
        {id: 'immersiveengineering:crafting/paper_from_sawdust'},
        {id: 'farmersdelight:paper_from_tree_bark'},
        {id: 'minecraft:paper'},
        {id: 'mekanism:paper'},
        {id: 'neapolitan:paper_from_banana_frond'},
        {id: 'projectvibrantjourneys:paper_from_reeds'},
        {id: 'minecraft:fermented_spider_eye'},
        {id: "minecraft:sugar_from_sugar_cane"},
        {id: "minecraft:sugar_from_honey_bottle"},
        {id: "railcraft:steel_chestplate"},
        {id: "railcraft:steel_leggings"},
        {id: "railcraft:steel_boots"},
        {id: "railcraft:steel_helmet"},
        {id: "railcraft:steel_shovel"},
        {id: "railcraft:steel_pickaxe"},
        {id: "railcraft:steel_axe"},
        {id: "railcraft:steel_hoe"},
        {id: "railcraft:steel_sword"},
        {id:"railcraft:steel_shears"},
        {id:"immersiveengineering:crafting/pickaxe_steel"},
        {id:"immersiveengineering:crafting/axe_steel"},
        {id:"immersiveengineering:crafting/shovel_steel"},
        {id:"immersiveengineering:crafting/hoe_steel"},
        {id:"immersiveengineering:crafting/sword_steel"},
        {id:"immersiveengineering:crafting/helmet_steel"},
        {id:"immersiveengineering:crafting/chestplate_steel"},
        {id:"immersiveengineering:crafting/leggings_steel"},
        {id:"immersiveengineering:crafting/boots_steel"},
        {output: "minecraft:cake", type: "minecraft:crafting_shaped"},
        {mod: "neapolitan",output: "/cake/", type: "minecraft:crafting_shaped"},
        {mod: "twilightdelight",output: "/cake/", type: "minecraft:crafting_shaped", not: {id: "twilightdelight:ghastling_mousse_cake", id:"twilightdelight:magic_cake_scroll"}}
    ])
    event.remove([])
    event.replaceInput(
        {},
        'minecraft:cocoa_beans',
        Ingredient.of('farmersexpanse:cocoa_powder')
    )
    event.replaceInput(
        {},
        'farmers_delight_christmas_editio:cinnamon',
        Ingredient.of('expandeddelight:cinnamon')
    )
})
