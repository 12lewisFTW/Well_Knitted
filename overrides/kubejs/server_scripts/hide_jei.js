RecipeViewerEvents.removeEntries('item', event => {
        event.remove([
        {item:"railcraft:steel_chestplate"},
        {item:"railcraft:steel_leggings"},
        {item:"railcraft:steel_boots"},
        {item:"railcraft:steel_helmet"},
        {item:"railcraft:steel_shovel"},
        {item:"railcraft:steel_pickaxe"},
        {item:"railcraft:steel_axe"},
        {item:"railcraft:steel_hoe"},
        {item:"railcraft:steel_sword"},
        {item:"railcraft:steel_shears"},
        {item:"railcraft:coke_oven_bricks"},
        {item:"railcraft:blast_furnace_bricks"},
        {item:"immersiveengineering:pickaxe_steel"},
        {item:"immersiveengineering:axe_steel"},
        {item:"immersiveengineering:shovel_steel"},
        {item:"immersiveengineering:hoe_steel"},
        {item:"immersiveengineering:sword_steel"},
        {item:"immersiveengineering:armor_steel_helmet"},
        {item:"immersiveengineering:armor_steel_chestplate"},
        {item:"immersiveengineering:armor_steel_leggings"},
        {item:"immersiveengineering:armor_steel_boots"},
        {item: "abnormals_delight:duck_fillet"},
        {item: "abnormals_delight:cooked_duck_fillet"},
        {item: "abnormals_delight:venison_shanks"},
        {item: "abnormals_delight:cooked_venison_shanks"},
        {item: "abnormals_delight:pike_slice"},
        {item: "abnormals_delight:cooked_pike_slice"},
        {item: "abnormals_delight:perch_slice"},
        {item: "abnormals_delight:cooked_perch_slice"},
        {item: "abnormals_delight:mulberry_cookie"},
        {item: "abnormals_delight:maple_cookie"},
        {item: "abnormals_delight:passion_fruit_glazed_duck"},
        {item: "abnormals_delight:dune_platter"},
        {item: "abnormals_delight:duck_noodles"},
        {item: "abnormals_delight:perch_with_mushrooms"},
        {item: "abnormals_delight:pike_with_beetroot"},
        {item: "abnormals_delight:maple_glazed_bacon"},
        {item: "abnormals_delight:escargot"},
        {item: "abnormals_delight:slabdish"},
        {item: "abnormals_delight:passion_aloe_nectar"},
        {item: "abnormals_delight:pickerelweed_juice"},
        {item: "abnormals_delight:yucca_gateau_slice"},
        {item: "sophisticatedstorage:tank"},
        {item: "sophisticatedstorage:copper_tank"},
        {item: "sophisticatedstorage:iron_tank"},
        {item: "sophisticatedstorage:gold_tank"},
        {item: "sophisticatedstorage:diamond_tank"},
        {item: "sophisticatedstorage:netherite_tank"},
        {item: "createdieselgenerators:crude_oil_bucket"},
        {item: "immersivepetroleum:crudeoil_bucket"},
        {item: "railcraft:crusher"}
        ])

});

const hiddenFluids = [
         "immersivepetroleum:crudeoil",
         "immersiveengineering:plantoil",
         "createdieselgenerators:crude_oil",
         "createdieselgenerators:plant_oil",
         "createaddition:seed_oil",
         "ad_astra:oil",
         "modern_industrialization:creosote",
         "railcraft:creosote"
]
RecipeViewerEvents.removeEntries('fluid', event => {
        hiddenFluids.forEach(fluid => event.remove(fluid))

});