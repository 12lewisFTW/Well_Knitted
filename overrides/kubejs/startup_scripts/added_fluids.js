Platform.mods.kubejs.name = 'Up For Testing'
StartupEvents.registry('fluid', event => {
  event.create('molasses', 'thick')
    .displayName('Molasses')
    .tint(0x785548)
    .slopeFindDistance(2)
    .tickRate(60)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(0)
      .stillTexture('minecraft:block/water_still')
      .flowingTexture('minecraft:block/water_flow')
      .canSwim(false)
      .canDrown(true)
      .density(8000)
      .viscosity(9000)
    )
    event.create('cream', 'thick')
    .displayName('Cream')
    .tint(0xfffae3)
    .slopeFindDistance(2)
    .tickRate(60)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(3)
      .stillTexture('kubejs:block/slush_still')
      .flowingTexture('kubejs:block/slush_flow')
      .canSwim(true)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('sugar_mash', 'thin')
    .displayName('Sugary Mash')
    .tint(0xD0DA70)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('farmerspizzeria:block/dorblu_cheese_still')
      .flowingTexture('farmerspizzeria:block/dorblu_cheese_flow')
      .canSwim(false)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('plant_mash', 'thin')
    .displayName('Plant Mash')
    .tint(0x679D38)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('farmerspizzeria:block/dorblu_cheese_still')
      .flowingTexture('farmerspizzeria:block/dorblu_cheese_flow')
      .canSwim(false)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('liquid_sugar', 'thick')
    .displayName('Fluid Sugar')
    .slopeFindDistance(3)
    .tint(0xF8F8F8)
    .tickRate(1)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('kubejs:block/sugar_fluid')
      .flowingTexture('kubejs:block/sugar_fluid')
      .canSwim(false)
      .canDrown(true)
      .density(100)
      .viscosity(200)
    )
  event.create('liquid_brown_sugar', 'thick')
    .displayName('Fluid Demerara Sugar')
    .slopeFindDistance(3)
    .tint(0xF8F8F8)
    .tickRate(1)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('kubejs:block/demerara_sugar_fluid')
      .flowingTexture('kubejs:block/demerara_sugar_fluid')
      .canSwim(false)
      .canDrown(true)
      .density(100)
      .viscosity(200)
    )
  event.create('crop_mash', 'thin')
    .displayName('Crop Mash')
    .tint(0x829e51)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('farmerspizzeria:block/dorblu_cheese_still')
      .flowingTexture('farmerspizzeria:block/dorblu_cheese_flow')
      .canSwim(false)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('molten_fluix', 'thick')
    .displayName('Molten Infused Fluix')
    .tint(0xa267d6)
    .slopeFindDistance(4)
    .tickRate(30)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('productivemetalworks:block/fluid/molten_metal')
      .flowingTexture('productivemetalworks:block/fluid/molten_metal_flow')
      .canSwim(false)
      .canDrown(false)
      .density(3000)
      .viscosity(6000)
      .lightLevel(15)
    )
  event.create('molten_cryolite', 'thick')
    .displayName('Molten Cryolite')
    .tint(0xf7f6fb)
    .slopeFindDistance(4)
    .tickRate(30)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('productivemetalworks:block/fluid/molten_metal')
      .flowingTexture('productivemetalworks:block/fluid/molten_metal_flow')
      .canSwim(false)
      .canDrown(false)
      .density(3000)
      .viscosity(6000)
      .lightLevel(15)
    )
  event.create('molten_alumina_infused_cryolite', 'thick')
    .displayName('Molten Alumina Infused Cryolite')
    .tint(0xb3bcc8)
    .slopeFindDistance(4)
    .tickRate(30)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('productivemetalworks:block/fluid/molten_metal')
      .flowingTexture('productivemetalworks:block/fluid/molten_metal_flow')
      .canSwim(false)
      .canDrown(false)
      .density(3000)
      .viscosity(6000)
      .lightLevel(15)
    )
    event.create('molten_ruby_infused_cryolite', 'thick')
    .displayName('Molten Ruby Infused Cryolite')
    .tint(0xf60095)
    .slopeFindDistance(4)
    .tickRate(30)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('productivemetalworks:block/fluid/molten_metal')
      .flowingTexture('productivemetalworks:block/fluid/molten_metal_flow')
      .canSwim(false)
      .canDrown(false)
      .density(3000)
      .viscosity(6000)
      .lightLevel(15)
    )
  event.create('chromium_slurry', 'thick')
    .displayName('Chromium Rich Slurry')
    .tint(0xc3777c)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('farmerspizzeria:block/dorblu_cheese_still')
      .flowingTexture('farmerspizzeria:block/dorblu_cheese_flow')
      .canSwim(false)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('molten_chromium', 'thick')
    .displayName('Molten Chromium')
    .tint(0x76ad85)
    .slopeFindDistance(4)
    .tickRate(30)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('productivemetalworks:block/fluid/molten_metal')
      .flowingTexture('productivemetalworks:block/fluid/molten_metal_flow')
      .canSwim(false)
      .canDrown(false)
      .density(3000)
      .viscosity(6000)
      .lightLevel(15)
    )
  event.create('alumina_slurry', 'thick')
    .displayName('Alumia Rich Slurry')
    .tint(0xef9ba0)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(1)
      .stillTexture('farmerspizzeria:block/dorblu_cheese_still')
      .flowingTexture('farmerspizzeria:block/dorblu_cheese_flow')
      .canSwim(false)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('chromium_solution', 'thin')
    .displayName('chromium Rich Solution')
    .tint(0x1a645e)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(3)
      .stillTexture('minecraft:block/water_still')
      .flowingTexture('minecraft:block/water_flow')
      .canSwim(true)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('alumina_solution', 'thin')
    .displayName('Alumina Rich Solution')
    .tint(0xf7f6fb)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(3)
      .stillTexture('minecraft:block/water_still')
      .flowingTexture('minecraft:block/water_flow')
      .canSwim(true)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('ice_water', 'thin')
    .displayName('Slush Water')
    .tint(0x90e0ef)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(3)
      .stillTexture('kubejs:block/slush_still')
      .flowingTexture('kubejs:block/slush_flow')
      .canSwim(true)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
  event.create('sweet_berry_wine', 'thin')
    .displayName('Sweet Berry Wine')
    .tint(0x9f0600)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(3)
      .stillTexture('minecraft:block/water_still')
      .flowingTexture('minecraft:block/water_flow')
      .canSwim(true)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )
    event.create('vinegar', 'thin')
    .displayName('Vinegar')
    .tint(0xb97e3e)
    .slopeFindDistance(3)
    .tickRate(10)      
    .tag('minecraft:fluid')
    .type(type => type
      .renderType(3)
      .stillTexture('minecraft:block/water_still')
      .flowingTexture('minecraft:block/water_flow')
      .canSwim(true)
      .canDrown(true)
      .density(1000)
      .viscosity(2000)
    )

});
MIRegistrationEvents.registerFluids(event => {
  event.register(
    "Thick Fuel", "thick_fuel",
    0x292000,
    "steam",
    false,
    "full"
  );
  event.register(
    "Steam Cracked Kerosene", "steam_cracked_kerosene",
    0x6b4401,
    "steam",
    false,
    "medium"
  );
  event.register(
    "Carbon Dioxide", "carbon_dioxide",
    0xf0f0f0,
    "plasma",
    true,
    "low"
  );
  event.register(
    "Menthol", "menthol",
    0xe9f7f4,
    "water",
    false,
    "low"
  );
  event.register(
    "Liquid Parafin", "parafin",
    0xededeb,
    "water",
    false,
    "low"
  );
    event.register(
    "1-4 Dioxane", "dioxane",
    0xffffff,
    "water",
    false,
    "low"
  );
  event.register(
    "Benzotrichloride", "benzotrichloride",
    0xf1e6ac,
    "water",
    false,
    "low"
  );
  event.register(
    "Benzoyl Chloride", "benzoyl_chloride",
    0xffffff,
    "water",
    false,
    "low"
  );
  event.register(
    "Benzophenone", "benzophenone",
    0xddd9dc,
    "water",
    false,
    "low"
  );
  event.register(
    "Allyl Chloride", "allyl_chloride",
    0xffffff,
    "water",
    false,
    "low"
  );
  event.register(
    "Hypochlorous Acid", "hypochlorous_acid",
    0xcce502,
    "water",
    false,
    "low"
  );
  event.register(
    "Dichlorohydrin", "dichlorohydrin",
    0xe7e7b1,
    "water",
    false,
    "low"
  );
  event.register(
    "Epichlorohydrin", "epichlorohydrin",
    0x3a3845,
    "water",
    false,
    "low"
  );
  event.register(
    "Bisphenol", "bisphenol",
    0xffffff,
    "water",
    false,
    "low"
  );
  event.register(
    "Epoxy Resin", "epoxy_resin",
    0xffffff,
    "water",
    false,
    "low"
  );
  event.register(
    "Xenon", "xenon",
    0xa39cc0,
    "water",
    false,
    "low"
  );
    event.register(
    "Brine", "brine",
    0x0077BE,
    "water",
    false,
    "low"
  );
    event.register(
    "Superconcentrated Brine", "superconcentrated_brine",
    0x8fcfa0,
    "water",
    false,
    "low"
  );
    event.register(
    "Magnesium Chloride", "magnesium_chloride",
    0xcceb88,
    "water",
    false,
    "low"
  );
    event.register(
    "Titanates Rich Hydroxide Solution", "titanate_hydroxide",
    0xe627b9,
    "water",
    false,
    "low"
  );
});
