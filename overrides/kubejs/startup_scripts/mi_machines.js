let MELTER;
let SOLIDIFIER;
let EXTRUDER;

MIMachineEvents.registerRecipeTypes(event => {
    MELTER = event.register("melter")
    .withItemInputs()
    .withFluidInputs()
    .withItemOutputs()
    .withFluidOutputs();
    SOLIDIFIER = event.register("solidifier")
    .withItemInputs()
    .withFluidInputs()
    .withItemOutputs()
    .withFluidOutputs()
    EXTRUDER = event.register('extruder')
    .withItemInputs()
    .withItemOutputs()
    .withFluidInputs();

});
MIMachineEvents.registerMachines(event => {
    event.craftingSingleBlock(
    "Melter", "melter", MELTER, ["bronze", "steel", "electric"],
    170, event.progressBar(83, 33, "melt"),
    event.efficiencyBar(50, 66),
    event.energyBar(15, 34),
    2,4,2,2,
    16,
    items => items.addSlots(62, 27, 1, 2).addSlots(109,27,2,2),
    fluids => fluids.addSlots(42,27,1,2).addSlots(149,27,1,2),
    true, false, false
    );
    event.craftingSingleBlock(
    "Solidifier", "solidifier", SOLIDIFIER, ["bronze", "steel", "electric"],
    170, event.progressBar(83, 33, "cool"),
    event.efficiencyBar(50, 66),
    event.energyBar(15, 34),
    2,4,2,2,
    16,
    items => items.addSlots(62, 27, 1, 2).addSlots(109,27,2,2),
    fluids => fluids.addSlots(42,27,1,2).addSlots(149,27,1,2),
    true, false, false
    );
    event.craftingSingleBlock(
    "Extruder","extruder",EXTRUDER, ["electric"],
    170, event.progressBar(77, 33, 'wiremill'), event.efficiencyBar(36, 60), event.energyBar(18, 30),
    1,2,1,0,
    16,
    items => items.addSlot(56, 35).addSlots(102, 35, 2, 1),
    fluids => fluids.addSlot(36, 35),
    true, true, false
    );

});

