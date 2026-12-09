BlockEvents.modification(event => {
  event.modify('projectvibrantjourneys:ferrous_gravel', block => {
    block.requiresTool = true
  })
});

