ClientEvents.loggedIn(event => {
  const groups = [
    { name: 'snowy_leaves', input: '#minecraft:leaves' },
    { name: 'snowy_planks', input: '#minecraft:planks' },
    { name: 'snowy_logs',   input: '#minecraft:logs' },
    { name: 'snowy_stone_bricks',   input: '#minecraft:stone_bricks' },
    { name: 'snowy_stone',  input: '#c:stones' },
    { name: 'snowy_ores',   input: '#c:ores' },
    { name: 'snowy_cobblestone',   input: '#c:cobblestones' },
    { name: 'snowy_sandstone',   input: '#c:sandstone/blocks' },
    { name: 'snowy_chipped_bricks',   input: '#chipped:bricks' },
    { name: 'snowy_chipped_cobblestone',   input: '#chipped:cobblestones' },
    { name: 'snowy_chipped_diorite',   input: '#chipped:diorite' },
    { name: 'snowy_chipped_granite',   input: '#chipped:granite' },
    { name: 'snowy_chipped_andesite',   input: '#chipped:andesite' },
    { name: 'snowy_chipped_deepslate',   input: '#chipped:deepslate' },
    { name: 'snowy_chipped_tuff',   input: '#chipped:tuff' },
    { name: 'snowy_chipped_mossy_stone_bricks',   input: '#chipped:mossy_stone_bricks' },
    { name: 'snowy_chipped_mossy_cobblestone',   input: '#chipped:mossy_cobblestone' },
    { name: 'snowy_chipped_packed_mud',   input: '#chipped:packed_mud' },
    { name: 'snowy_chipped_mud_bricks',   input: '#chipped:mud_bricks' },
    { name: 'snowy_chipped_sandstone',   input: '#chipped:sandstone' },
    { name: 'snowy_chipped_red_sandstone',   input: '#chipped:red_sandstone' },
    { name: 'snowy_chipped_prismarine',   input: '#chipped:prismarine' },
    { name: 'snowy_chipped_dark_prismarine',   input: '#chipped:dark_prismarine' },
    { name: 'snowy_chipped_netherack',   input: '#chipped:netherack' },
    { name: 'snowy_chipped_nether_bricks',   input: '#chipped:nether_bricks' },
    { name: 'snowy_chipped_red_nether_bricks',   input: '#chipped:red_nether_bricks' },
    { name: 'snowy_chipped_basalt',   input: '#chipped:basalt' },
    { name: 'snowy_chipped_blackstone',   input: '#chipped:blackstone' },
    { name: 'snowy_chipped_gilded_blackstone',   input: '#chipped:gilded_blackstone' },
    { name: 'snowy_chipped_end_stone',   input: '#chipped:end_stone' },
    { name: 'snowy_chipped_lodestone',   input: '#chipped:lodestone' },
    { name: 'snowy_chipped_purpur',   input: '#chipped:purpur_block' },
    { name: 'snowy_waxed_copper',   input: '#chipped:waxed_copper_block' },
    { name: 'snowy_waxed_exposed_copper',   input: '#chipped:waxed_exposed_copper_block' },
    { name: 'snowy_waxed_weathered_copper',   input: '#chipped:waxed_weathered_copper' },
    { name: 'snowy_waxed_oxidized_copper',   input: '#chipped:waxed_oxidized_copper' },
    { name: 'snowy_sulfur_cube_swallowable',   input: '#minecraft:sulfur_cube_swallowable' },


    { name: 'snowy_ice',    input: ['minecraft:blue_ice', 'minecraft:packed_ice'] }
  ]

  let filesUpdated = 0

  groups.forEach(group => {
    let path = `kubejs/assets/snowrealmagic/fusion/model_modifiers/blocks/${group.name}.json`
    let targets = []

    if (Array.isArray(group.input)) {
      targets = group.input.slice()
    } else if (group.input.startsWith('#')) {
      targets = Ingredient.of(group.input).itemIds.toArray()
        .map(id => String(id))
        .filter(id => id !== 'minecraft:barrier')
    } else {
      targets = [group.input]
    }

    if (targets.length === 0) return

    targets.sort()

    let existingJson = JsonIO.read(path)
    let existingTargets = []

    if (existingJson != null && existingJson.targets != null) {
      for (let id of existingJson.targets) {
        existingTargets.push(id.getAsString ? id.getAsString() : String(id).replace(/^"|"$/g, ''))
      }
      existingTargets.sort()
    }

    if (JSON.stringify(targets) !== JSON.stringify(existingTargets)) {
      JsonIO.write(path, {
        targets: targets,
        ignore_missing_targets: true,
        append_models: [
          {
            model: 'snowrealmagic:block/leaf_snowy_leaves',
            conditions: [
              {
                type: 'fusion:match_block',
                blocks: [
                  'minecraft:snow',
                  'minecraft:snow_block'
                ],
                offset: [0, 1, 0]
              }
            ]
          }
        ]
      })
      filesUpdated++
    }
  })

  if (filesUpdated > 0) {
    Client.tell(Text.green(`Updated ${filesUpdated} Snowy Fusion JSON file(s)! Press F3 + T To Reload.`))
  }
})


