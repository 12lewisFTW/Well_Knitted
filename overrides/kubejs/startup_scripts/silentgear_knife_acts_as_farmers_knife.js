const $ModifyDefaultComponentsEvent = Java.loadClass('net.neoforged.neoforge.event.ModifyDefaultComponentsEvent')
const $DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
const $Tool = Java.loadClass('net.minecraft.world.item.component.Tool')
const $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
const $Optional = Java.loadClass('java.util.Optional')
const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $BlockTags = Java.loadClass('net.minecraft.tags.BlockTags')
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const SILENT_GEAR_KNIVES = [
    'silentgear:crude_knife',
    'silentgear:knife'
]

NativeEvents.onEvent($ModifyDefaultComponentsEvent, event => {
    const cobwebBlocks = [$Blocks.COBWEB]

    const naturalCobweb = $BuiltInRegistries.BLOCK.get($ResourceLocation.parse('projectvibrantjourneys:natural_cobweb'))
    if (naturalCobweb != $Blocks.AIR) {
        cobwebBlocks.push(naturalCobweb)
    }

    const cobwebRule = $Tool.Rule.minesAndDrops(cobwebBlocks, 15.0)

    const knifeTag = $BlockTags.create($ResourceLocation.parse('farmersdelight:mineable/knife'))
    const knifeHolderSet = $BuiltInRegistries.BLOCK.getOrCreateTag(knifeTag)
    const knifeRule = new $Tool.Rule(knifeHolderSet, $Optional.of(1.5), $Optional.of(true))

    const toolComponent = new $Tool([cobwebRule, knifeRule], 1.0, 1)

    for (const knifeId of SILENT_GEAR_KNIVES) {
        event.modify(knifeId, builder => {
            builder.set($DataComponents.TOOL, toolComponent)
        })
    }
})