//const COBWEB_BLOCKS = [
//    'minecraft:cobweb',
//    'projectvibrantjourneys:natural_cobweb'
//]
//BlockEvents.broken(COBWEB_BLOCKS, event => {
//    const { player, block } = event
//    if (!player || player.isCreative()) return
//
//   const held = player.mainHandItem
//    if (held.id === 'silentgear:knife') {
//        block.popItem('minecraft:string')
//        held.hurtAndBreak(1, player, 'mainhand')
//    }
//})

ServerEvents.tags('block', event => {
    event.add('farmersdelight:mineable/knife', 'projectvibrantjourneys:natural_cobweb')
    event.add('c:cobwebs', 'projectvibrantjourneys:natural_cobweb')
    event.add('minecraft:sword_efficient', 'projectvibrantjourneys:natural_cobweb')
})