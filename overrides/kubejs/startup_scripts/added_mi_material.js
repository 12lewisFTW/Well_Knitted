MIMaterialEvents.addMaterials(event => {
    event.createMaterial("Fiery", "fiery", 0x1f1f1f, builder => {
        builder.addParts("nugget", "dust", "tiny_dust", "rod", "gear", "ring", "blade", "rotor", "plate", "bolt", "large_plate", "curved_plate", "wire", "fine_wire")
            .materialSet("shiny")
            .addExternalPart("block", "twilightforest:fiery_block")
            .addExternalPart("ingot", "twilightforest:fiery_ingot")
            .pipeCasing()
            .machineCasing()
            .defaultRecipes();
    });
    event.createMaterial("Brass", "brass", 0xfbcc68, builder => {
        builder.addParts("nugget", "dust", "tiny_dust", "rod", "gear", "ring", "blade", "rotor", "plate", "bolt", "large_plate", "curved_plate", "wire", "fine_wire", "drill")
            .materialSet("shiny")
            .addExternalPart("block", "create:brass_block")
            .addExternalPart("ingot", "create:brass_ingot")
            .addExternalPart("machine_casing", "create:brass_casing")
            .customRegularPart("Tiny Plate", "tiny_plate")
            .pipeCasing()
            .forgeHammerRecipes()
            .defaultRecipes();
    });
    event.createMaterial("Spelter", "andesite_alloy", 0x829789, builder => {
        builder.addParts("nugget", "dust", "tiny_dust", "rod", "gear", "ring", "blade", "rotor", "bolt", "large_plate", "curved_plate", "wire", "fine_wire")
            .materialSet("shiny")
            .addExternalPart("block", "create:andesite_alloy_block")
            .addExternalPart("ingot", "create:andesite_alloy")
            .addExternalPart("plate", "createdeco:andesite_sheet")
            .addExternalPart("machine_casing", "create:andesite_casing")
            .pipeCasing()
            .forgeHammerRecipes()
            .defaultRecipes();
    });
    event.createMaterial("Magnesium", "magnesium", 0xc1c2c3, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("metallic")
            .defaultRecipes();
    });
    event.createMaterial("Al-Mg Alloy", "al_mag", 0x6dc7be, builder => {
        builder.addParts("dust", "tiny_dust", "plate", "wire", "fine_wire", "ingot", "nugget")
            .customRegularPart("Tiny Plate", "tiny_plate")
            .materialSet("metallic")
            .defaultRecipes();
    });
    event.createMaterial("Magnesite", "magnesite", 0xebda88, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .defaultRecipes()
            .ore({
                "ore_set": "quartz",
                "generate": true,
                "vein_size": 8,
                "veins_per_chunk": 5,
                "max_y": -7,
                "biome_tag": "twilightforest:in_twilight_forest"
            })
            .rawMetal("copper");
    });
    event.createMaterial("Cryolite", "cryolite", 0xf7f6fb, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .defaultRecipes()
            .ore({
                "ore_set": "quartz",
                "generate": true,
                "vein_size": 8,
                "veins_per_chunk": 15,
                "max_y": 128,
                "biome_tag": "tropicraft:in_tropicraft"
            })
            .rawMetal("copper");
    });
    event.createMaterial("Sodium-Magnesium", "sodium_magnesium", 0x89b0d6, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("metallic")
            .defaultRecipes();
    });
    event.createMaterial("Iron(III)Hydroxide", "iron3_hydroxide", 0xd7570a, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .defaultRecipes();
    });
    event.createMaterial("Chromium(III)Hydroxide", "chromium3_hydroxide", 0x1a645e, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .defaultRecipes();
    });
    event.createMaterial("Alumina", "alumina", 0xf7f6fb, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .specialCasing("Chemically Inert Machine Casing", "chemically_inert_machine_casing", 8.0)
            .defaultRecipes();
    });
    event.createMaterial("Anodized Alumina", "anodized_alumina", 0xf7f6fb, builder => {
        builder.addParts("large_plate")
            .materialSet("dull");
    });
    event.createMaterial("Iron(II)chloride", "iron2_chloride", 0xfff2ba, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .defaultRecipes();
    });
    event.createMaterial("Aluminum Chloride", "aluminum_chloride", 0xd7d955, builder => {
        builder.addParts("dust", "tiny_dust")
            .materialSet("dull")
            .defaultRecipes();
    });
    event.createMaterial("Glass", "glass", 0xf4f4f4, builder => {
        builder.addParts("wire")
            .customRegularPart("Fibers", "fibers")
            .materialSet("dull");
    });
    event.createMaterial("Lithium", "lithium", 0xffb400, builder => {
        builder.addParts("dust","tiny_dust","ingot","nugget")
            .materialSet("metallic")
            .battery(20000000000)
            .defaultRecipes();
    });
    event.createMaterial("Zinc", "zinc", 0xc5f2cc, builder => {
        builder.addParts("dust","tiny_dust")
            .addExternalPart("ingot", "create:zinc_ingot")
            .addExternalPart("nugget", "create:zinc_nugget")
            .addExternalPart("plate", "createaddition:zinc_sheet")
            .addExternalPart("block", "create:zinc_block")
            .materialSet("metallic")
            .defaultRecipes();
    });
    event.createMaterial("Enderium", "enderium", 0x0e5c4c, builder => {
        builder.addParts("nugget", "ingot", "hot_ingot", "dust", "tiny_dust", "rod", "gear", "ring", "blade", "rotor", "bolt", "plate", "large_plate", "curved_plate", "wire", "fine_wire")
            .materialSet("metallic")
            .customRegularPart("Tiny Plate", "tiny_plate")
            .block("netherite")
            .defaultRecipes();
    });
    event.createMaterial("Aluminium-Steel", "aluminum_steel", 0x98D9DA, builder => {
        builder.addParts("nugget", "ingot", "hot_ingot", "dust", "tiny_dust", "rod", "drill")
            .materialSet("metallic")
            .block("copper")
            .defaultRecipes();
    });
    event.createMaterial("Fluix Infused", "fluix", 0xa267d6, builder => {
        builder.addParts("nugget", "ingot", "hot_ingot", "dust", "tiny_dust", "plate", "wire", "fine_wire")
            .customRegularPart("Wispy Wire", "wispy_wire")
            .materialSet("metallic")
            .block("netherite")
            .defaultRecipes();
    });
    event.createMaterial("Conductive Quartz", "conductive_quartz", 0xb3deff, builder => {
        builder.addParts("nugget", "ingot", "dust", "tiny_dust", "plate", "wire", "fine_wire")
            .customRegularPart("Wispy Wire", "wispy_wire")
            .materialSet("metallic")
            .block("netherite")
            .forgeHammerRecipes()
            .defaultRecipes();

    });
    event.createMaterial("Crimson Steel", "crimson_steel", 0xdc143c, builder => {
        builder.addParts("tiny_dust", "plate", "wire", "fine_wire", "rod")
            .addExternalPart("ingot", "silentgear:crimson_steel_ingot")
            .addExternalPart("dust", "silentgear:crimson_steel_dust")
            .addExternalPart("nugget", "silentgear:crimson_steel_nugget")
            .customRegularPart("Wispy Wire", "wispy_wire")
            .materialSet("shiny")
            .defaultRecipes();

    });
    event.createMaterial("Sky Steel", "sky_steel", 0x2d2f2d, builder => {
        builder.addParts("tiny_dust", "dust", "plate", "nugget")
            .addExternalPart("ingot", "megacells:sky_steel_ingot")
            .addExternalPart("block", "megacells:sky_steel_block")
            .materialSet("metallic")
            .defaultRecipes();

    });
    event.createMaterial("Constantan", "constantan", 0xff9f7e, builder => {
        builder.addParts("rod")
            .customRegularPart("Heat Pipe", "heat_pipe")
            .materialSet("metallic")
            .addExternalPart("ingot", "immersiveengineering:ingot_constantan")
            .addExternalPart("plate", "immersiveengineering:plate_constantan")
            .addExternalPart("dust", "immersiveengineering:dust_constantan")
            .addExternalPart("block", "immersiveengineering:storage_constantan")
            .addExternalPart("nugget", "immersiveengineering:nugget_constantan")
            .defaultRecipes();
    });
    event.createMaterial("Cloggrum", "cloggrum", 0x968168, builder => {
        builder.addParts("crushed_dust")
            .addExternalPart("ingot", "undergarden:cloggrum_ingot")
            .addExternalPart("block", "undergarden:cloggrum_block")
            .addExternalPart("nugget", "undergarden:cloggrum_nugget")
            .defaultRecipes();
    });
    event.createMaterial("Froststeel", "froststeel", 0x90b9e0, builder => {
        builder.addParts("crushed_dust")
            .addExternalPart("ingot", "undergarden:froststeel_ingot")
            .addExternalPart("block", "undergarden:froststeel_block")
            .addExternalPart("nugget", "undergarden:froststeel_nugget")
            .defaultRecipes();
    });



});
MIMaterialEvents.modifyMaterial("steel", event => {
    event.builder
    .customRegularPart("Tiny Plate", "tiny_plate")
    .addParts("wire")
});
MIMaterialEvents.modifyMaterial("gold", event => {
    event.builder
    .customRegularPart("Tiny Plate", "tiny_plate")
    .addParts("wire")
});
MIMaterialEvents.modifyMaterial("electrum", event => {
    event.builder
    .customRegularPart("Wispy Wire", "wispy_wire")
});
MIMaterialEvents.modifyMaterial("silicon", event => {
    event.builder
    .customRegularPart("Tiny Plate", "tiny_plate")
});
MIMaterialEvents.modifyMaterial("iron", event => {
    event.builder
    .customRegularPart("Tiny Plate", "tiny_plate")
    .addParts("wire")
});
MIMaterialEvents.modifyMaterial("kanthal", event => {
    event.builder
    .addParts("fine_wire")
    .customRegularPart("Wispy Wire", "wispy_wire")
});
MIMaterialEvents.modifyMaterial("invar", event => {
    event.builder
    .forgeHammerRecipes()
});
MIMaterialEvents.modifyMaterial("lead", event => {
    event.builder
    .forgeHammerRecipes()
    .addParts("wire")
});



