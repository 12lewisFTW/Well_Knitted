StartupEvents.registry('block', event => {
  event.create('spelter_casing')
  .displayName('Spelter Casing')

  event.create('paper_block')
    .displayName('Paper Block')
    .soundType('wool')
    .hardness(0.8)
})