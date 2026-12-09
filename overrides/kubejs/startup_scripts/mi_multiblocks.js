
let CUTTING_MACHINE;
let CENTRIFUGE;
let SHOP;

MIMachineEvents.registerRecipeTypes((event) =>
{
	SHOP = event.register("shop")
		.withItemInputs()
		.withItemOutputs()
		.withFluidInputs()
		.withFluidOutputs();
});

MIMachineEvents.registerCasings(event => {
    event.registerBlockImitation("advanced_machine_casing", "modern_industrialization:advanced_machine_casing")
	event.registerBlockImitation("chemically_inert_machine_casing", "modern_industrialization:chemically_inert_machine_casing")
	event.registerBlockImitation("spelter_casing","kubejs:spelter_casing");
});
function createGenericTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)

{
	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const Accumulator = event.memberOfBlock("createaddition:modular_accumulator")
	const genericShape = event.layeredShape("advanced_machine_casing",
		[
			["HAH", "HAH", "CCC", "HHH"],
			["AHA", "A A", "C C", "HHH"],
			["HA#", "HAH", "CCC", "HHH"],
		])
		.key("H", advancedMember, genericHatch)
		.key("C", CoilMember, event.noHatch())
		.key("A", Accumulator, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		genericShape,
		(workstations) => workstations.add(coilBlockId),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
};

function createCuttingTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const fluidOnlyHatch = event.hatchOf("fluid_input", "fluid_output");
	const itemOnlyHatch = event.hatchOf("item_input", "item_output");
	const energyOnlyHatch = event.hatchOf("energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const pipette = event.memberOfBlock("fluid:pipette");
	const mechanicalArm = event.memberOfBlock("create:mechanical_arm");
	const saw = event.memberOfBlock("create:mechanical_saw");
	const glass = event.memberOfBlock("mekanism:structural_glass");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const cuttingShape = event.layeredShape("advanced_machine_casing",
		[
			["CCCCC","HFHIH", "HGGGH", "HHHHH"],
			["CHHHC","HPBAH", "G   G", "HHHHH"],
			["CCCCC","HFHI#", "HGGGH", "HHHHH"],
		])
		.key("H", advancedMember, energyOnlyHatch)
		.key("F", advancedMember, fluidOnlyHatch)
		.key("I", advancedMember, itemOnlyHatch)
		.key("C", CoilMember, event.noHatch())
		.key("A", mechanicalArm, event.noHatch())
		.key("P", pipette, event.noHatch())
		.key("B", saw, event.noHatch())
		.key("G", glass, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		cuttingShape,
		(workstations) => workstations.add("modern_industrialization:bronze_cutting_machine", "modern_industrialization:steel_cutting_machine", "modern_industrialization:electric_cutting_machine"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

function createCentrifugeTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const scaffold = event.memberOfBlock("immersiveengineering:steel_scaffolding_standard");
	const sheetMetal = event.memberOfBlock("immersiveengineering:sheetmetal_electrum");
	const MetalSlabDouble = event.memberOfBlockState("immersiveengineering:slab_steel_scaffolding_standard", (state) => Block.withProperties(state, {type: "double"}))
	const glass = event.memberOfBlock("mekanism:structural_glass");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const centrifugeShape = event.layeredShape("advanced_machine_casing",
		[
			["ZHZ", "SCS", "ZHZ", "SMS", "SMS", "SMS", "SMS", "Z Z"],
			["HHH", "CHC", "HHH", "MMM", "M M", "M M", "MMM", "   "],
			["ZHZ", "SCS", "Z#Z", "SMS", "SGS", "SMS", "SMS", "Z Z"],
		])
		.key("Z", MetalSlabDouble, event.noHatch())
		.key("H", advancedMember, genericHatch)
		.key("S", scaffold, event.noHatch())
		.key("M", sheetMetal, event.noHatch())
		.key("C", CoilMember, event.noHatch())
		.key("G", glass, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		centrifugeShape,
		(workstations) => workstations.add("modern_industrialization:centrifuge"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

function createCompressorTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)

{
	
	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const scaffold = event.memberOfBlock("immersiveengineering:steel_scaffolding_standard");
	const shaft = event.memberOfBlock("create:shaft");
	const sheetMetalSlab = event.memberOfBlockState("immersiveengineering:slab_sheetmetal_electrum", (state) => Block.withProperties(state, {type: "bottom"}))
	const piston = event.memberOfBlockState("minecraft:piston",(state) => Block.withProperties(state, {facing: "down"}))
	const CoilMember = event.memberOfBlock(coilBlockId);
	const Accumulator = event.memberOfBlock("createaddition:modular_accumulator")
	const compressorShape = event.layeredShape("advanced_machine_casing",
		[
			["HAH", "HAH", "SSS","CCC", "FFF"],
			["AHA", "A A", "SPS","CXC", "FFF"],
			["HA#", "HAH", "SSS","CCC", "FFF"],
		])
		.key("F", sheetMetalSlab, event.noHatch())
		.key("S", scaffold, event.noHatch())
		.key("X", shaft, event.noHatch())
		.key("P", piston, event.noHatch())
		.key("H", advancedMember, genericHatch)
		.key("C", CoilMember, event.noHatch())
		.key("A", Accumulator, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		compressorShape,
		(workstations) => workstations.add("modern_industrialization:bronze_compressor", "modern_industrialization:steel_compressor", "modern_industrialization:electric_compressor"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
};

function createAssemblerTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)

{
	
	const glass = event.memberOfBlock("mekanism:structural_glass");
	const pipette = event.memberOfBlockState("fluid:pipette", (state) => Block.withProperties(state, {ceiling: "false"}));
	const mechanicalArm = event.memberOfBlockState("create:mechanical_arm", (state) => Block.withProperties(state, {ceiling: "true"}));
	const workBench = event.memberOfBlockState("immersiveengineering:craftingtable", (state) => Block.withProperties(state, {facing: "north"}));
	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const sheetMetalSlab = event.memberOfBlockState("immersiveengineering:slab_sheetmetal_electrum", (state) => Block.withProperties(state, {type: "bottom"}))
	const CoilMember = event.memberOfBlock(coilBlockId);
	const assemblerShape = event.layeredShape("advanced_machine_casing",
		[
			["HHHHH", "HCCCH", "HCCCH", "FFFFF"],
			["HHHHH", "GP  G", "G  MG", "FFFFF"],
			["HHHHH", "G W G", "G   G", "FFFFF"],
			["HHHHH", "G  PG", "GM  G", "FFFFF"],
			["HH#HH", "HGGGH", "HGGGH", "FFFFF"],
		])
		.key("P", pipette, event.noHatch())
		.key("M", mechanicalArm, event.noHatch())
		.key("W", workBench, event.noHatch())
		.key("F", sheetMetalSlab, event.noHatch())
		.key("H", advancedMember, genericHatch)
		.key("C", CoilMember, event.noHatch())
		.key("G", glass, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		assemblerShape,
		(workstations) => workstations.add( "modern_industrialization:assembler"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
};

function createMaceratorTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)

{
	const crushingWheel = event.memberOfBlock("create:crushing_wheel")
	const scaffold = event.memberOfBlock("immersiveengineering:steel_scaffolding_standard");
	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const maceratorShape = event.layeredShape("advanced_machine_casing",
		[
			["SHS", "SHS", "SHS"],
			["HHH", "CWC", "HHH"],
			["HHH", "C C", "HHH"],
			["HHH", "CWC", "HHH"],
			["SHS", "S#S", "SHS"],
		])
		.key("W", crushingWheel, event.noHatch())
		.key("S", scaffold, event.noHatch())
		.key("H", advancedMember, genericHatch)
		.key("C", CoilMember, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		maceratorShape,
		(workstations) => workstations.add( "modern_industrialization:bronze_macerator", "modern_industrialization:steel_macerator", "modern_industrialization:electric_macerator"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
};

function createChemicalTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const inputOnlyHatch = event.hatchOf("fluid_input", "item_input");
	const outputOnlyHatch = event.hatchOf("fluid_output", "item_output");
	const energyOnlyHatch = event.hatchOf("energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:chemically_inert_machine_casing");
	const scaffold = event.memberOfBlock("immersiveengineering:steel_scaffolding_standard");
	const metalSlabUp = event.memberOfBlockState("immersiveengineering:slab_steel_scaffolding_standard", (state) => Block.withProperties(state, {type: "top"}))
	const MetalSlabDouble = event.memberOfBlockState("immersiveengineering:slab_steel_scaffolding_standard", (state) => Block.withProperties(state, {type: "double"}))
	const metalSlabDown = event.memberOfBlockState("immersiveengineering:slab_steel_scaffolding_standard", (state) => Block.withProperties(state, {type: "bottom"}))
	const CoilMember = event.memberOfBlock(coilBlockId);
	const chemicalShape = event.layeredShape("chemically_inert_machine_casing",
		[
			["ZUUUZ","S   S", "SGGGS", "SGGGS","SGGGS","SGGGS","SGGGS","S   S","ZDDDZ"],
			["UCCCU"," FFF ", "G   G", "G   G","G   G","G   G","G   G"," III ","D   D"],
			["UCHCU"," FGF ", "G   G", "G   G","G   G","G   G","G   G"," III ","D   D"],
			["UCCCU"," FFF ", "G   G", "G   G","G   G","G   G","G   G"," III ","D   D"],
			["ZUUUZ","S   S", "SG#GS", "SGGGS","SGGGS","SGGGS","SGGGS","S   S","ZDDDZ"],
		])
		.key("Z", MetalSlabDouble, event.noHatch())
		.key("G", advancedMember, event.noHatch())
		.key("S", scaffold, event.noHatch())
		.key("U", metalSlabUp, event.noHatch())
		.key("D", metalSlabDown, event.noHatch())
		.key("H", advancedMember, energyOnlyHatch)
		.key("F", advancedMember, outputOnlyHatch)
		.key("I", advancedMember, inputOnlyHatch)
		.key("C", CoilMember, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		chemicalShape,
		(workstations) => workstations.add( "modern_industrialization:chemical_reactor"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

function createMixerTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const basin = event.memberOfBlock("create:basin");
	const mixer = event.memberOfBlock("create:mechanical_mixer");
	const glass = event.memberOfBlock("mekanism:structural_glass");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const mixerShape = event.layeredShape("advanced_machine_casing",
		[
			["HHH","HGH", "HGH", "CCC","HHH"],
			["HHH","GBG", "G G", "CMC","HHH"],
			["HH#","HGH", "HGH", "CCC","HHH"],
		])
		.key("H", advancedMember, genericHatch)
		.key("G", glass, genericHatch)
		.key("B", basin, event.noHatch())
		.key("M", mixer, event.noHatch())
		.key("C", CoilMember, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		mixerShape,
		(workstations) => workstations.add( "modern_industrialization:bronze_mixer","modern_industrialization:steel_mixer","modern_industrialization:electric_mixer"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

function createPackerTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const packager = event.memberOfBlock("create:packager");
	const press = event.memberOfBlock("create:mechanical_press");
	const glass = event.memberOfBlock("mekanism:structural_glass");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const packerShape = event.layeredShape("advanced_machine_casing",
		[
			["HHH","HGH", "HGH", "CCC","HHH"],
			["HHH","GBG", "G G", "CMC","HHH"],
			["HH#","HGH", "HGH", "CCC","HHH"],
		])
		.key("H", advancedMember, genericHatch)
		.key("G", glass, genericHatch)
		.key("B", packager, event.noHatch())
		.key("M", press, event.noHatch())
		.key("C", CoilMember, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		packerShape,
		(workstations) => workstations.add( "modern_industrialization:steel_packer","modern_industrialization:electric_packer"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

function createUnPackerTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const advancedMember = event.memberOfBlock("modern_industrialization:advanced_machine_casing");
	const packager = event.memberOfBlock("create:packager");
	const deployer = event.memberOfBlock("create:deployer");
	const glass = event.memberOfBlock("mekanism:structural_glass");
	const CoilMember = event.memberOfBlock(coilBlockId);
	const packerShape = event.layeredShape("advanced_machine_casing",
		[
			["HHH","HGH", "HGH", "CCC","HHH"],
			["HHH","GBG", "G G", "CMC","HHH"],
			["HH#","HGH", "HGH", "CCC","HHH"],
		])
		.key("H", advancedMember, genericHatch)
		.key("G", glass, genericHatch)
		.key("B", packager, event.noHatch())
		.key("M", deployer, event.noHatch())
		.key("C", CoilMember, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		packerShape,
		(workstations) => workstations.add( "modern_industrialization:steel_unpacker","modern_industrialization:electric_unpacker"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

function createShopTier(event, id, coilBlockId, genericRecipeType, maxBaseEu, multiplier, euCostMultiplier)
{

	const genericHatch = event.hatchOf("item_input", "item_output", "fluid_input", "fluid_output", "energy_input");
	const casingMember = event.memberOfBlock("create:andesite_casing");
	const sack = event.memberOfBlock("supplementaries:sack");
	const safe = event.memberOfBlockState("create_currency_shops:coin_safe", (state) => Block.withProperties(state, {facing: "west"}));
	const fence = event.memberOfBlock("minecraft:oak_fence");
	const marketBottom = event.memberOfBlockState("farmingforblockheads:market", (state) => Block.withProperties(state, {half: "lower", facing: "south"}))
	const marketTop = event.memberOfBlockState("farmingforblockheads:market", (state) => Block.withProperties(state, {half: "upper", facing: "south"}))
	const slab = event.memberOfBlockState("minecraft:spruce_slab", (state) => Block.withProperties(state, {type: "bottom"}));
	const CoilMember = event.memberOfBlock(coilBlockId);
	const roof = event.memberOfBlock("mcwroofs:spruce_planks_upper_lower_roof");
	const shopShape = event.layeredShape("spelter_casing",
		[
			["HHHHH","FHFHF", "F F F", "RRRRR"],
			["HHCHH","HS sH", "     ", "RZZZR"],
			["HH#HH","F M F", "F m F", "RRRRR"],
		])
		.key("H", casingMember, genericHatch)
		.key("F", fence, event.noHatch())
		.key("S", sack, event.noHatch())
		.key("s", safe, event.noHatch())
		.key("C", CoilMember, event.noHatch())
		.key("M", marketBottom, event.noHatch())
		.key("m", marketTop, event.noHatch())
		.key("R", roof, event.noHatch())
		.key("Z", slab, event.noHatch())
		.build();
	return event.createTier(
		id,
		genericRecipeType,
		shopShape,
		(workstations) => workstations.add( "create:andesite_casing"),
		maxBaseEu,
		multiplier,
		euCostMultiplier
	);
}

MITweaksMachineEvents.registerTieredMultiblocks((event) =>
{
	const melterCupronickel = createGenericTier(event, "large_cupronickel_melter", "modern_industrialization:cupronickel_coil", MELTER, 32, 8, 1);
	const melterKanthal = createGenericTier(event, "large_kanthal_melter", "modern_industrialization:kanthal_coil", MELTER, 128, 16, 2.0);
	const melterSuperconductor = createGenericTier(event, "large_superconductor_melter", "modern_industrialization:superconductor_coil", MELTER, 1024, 32, 4.0);
	event.electricStandalone(
		"Large Melter", "large_melter",
		(tiers) => tiers.add(melterCupronickel).add(melterKanthal).add(melterSuperconductor),
		event.progressBar(83, 33, "melt"),
		(itemInputs) => itemInputs.addSlots(62, 27, 1, 2),
		(itemOutputs) => itemOutputs.addSlots(109,27,2,2),
		(fluidInputs) => fluidInputs.addSlots(42,27,1,2),
		(fluidOutputs) => fluidOutputs.addSlots(149,27,1,2),
		"frostproof_machine_casing", "large_melter", true, false, false
	);
	const solidifierCupronickel = createGenericTier(event, "large_cupronickel_solidifier", "modern_industrialization:cupronickel_coil", SOLIDIFIER, 32, 8, 1);
	const solidifierKanthal = createGenericTier(event, "large_kanthal_solidifier", "modern_industrialization:kanthal_coil", SOLIDIFIER, 128, 16, 2.0);
	const solidifierSuperconductor = createGenericTier(event, "large_superconductor_solidifier", "modern_industrialization:superconductor_coil", SOLIDIFIER, 1024, 32, 4.0);
	event.electricStandalone(
		"Large Solidifier", "large_solidifier",
		(tiers) => tiers.add(solidifierCupronickel).add(solidifierKanthal).add(solidifierSuperconductor),
		event.progressBar(83, 33, "cool"),
		(itemInputs) => itemInputs.addSlots(62, 27, 1, 2),
		(itemOutputs) => itemOutputs.addSlots(109,27,2,2),
		(fluidInputs) => fluidInputs.addSlots(42,27,1,2),
		(fluidOutputs) => fluidOutputs.addSlots(149,27,1,2),
		"frostproof_machine_casing", "large_solidifier", true, false, false
	);
	const cuttingMachineCupronickel = createCuttingTier(event, "large_cupronickel_cutting_machine", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:cutting_machine"), 32, 8, 1);
	const cuttingMachineKanthal = createCuttingTier(event, "large_kanthal_cutting_machine", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:cutting_machine"), 128, 16, 2.0);
	const cuttingMachineSuperconductor = createCuttingTier(event, "large_superconductor_cutting_machine", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:cutting_machine"), 1024, 32, 4.0);
	event.electric(
		"Large Cutting Machine", "large_cutting_machine",
		(tiers) => tiers.add(cuttingMachineCupronickel).add(cuttingMachineKanthal).add(cuttingMachineSuperconductor),
		"frostproof_machine_casing", "cutting_machine", true, false, false
	);
	const centrifugeCupronickel = createCentrifugeTier(event, "large_cupronickel_centrifuge", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:centrifuge"), 32, 8, 1);
	const centrifugeKanthal = createCentrifugeTier(event, "large_kanthal_centrifuge", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:centrifuge"), 128, 16, 2.0);
	const centrifugeSuperconductor = createCentrifugeTier(event, "large_superconductor_centrifuge", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:centrifuge"), 1024, 32, 4.0);
	event.electric(
		"Large Centrifuge", "large_centrifuge",
		(tiers) => tiers.add(centrifugeCupronickel).add(centrifugeKanthal).add(centrifugeSuperconductor),
		"frostproof_machine_casing", "centrifuge", true, false, false
	);
	const compressorCupronickel = createCompressorTier(event, "large_cupronickel_compressor", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:compressor"), 32, 8, 1);
	const compressorKanthal = createCompressorTier(event, "large_kanthal_compressor", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:compressor"), 128, 16, 2.0);
	const compressorSuperconductor = createCompressorTier(event, "large_superconductor_compressor", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:compressor"), 1024, 32, 4.0);
	event.electric(
		"Large Compressor", "large_compressor",
		(tiers) => tiers.add(compressorCupronickel).add(compressorKanthal).add(compressorSuperconductor),
		"frostproof_machine_casing", "compressor", true, false, false
	);
	const assemblerCupronickel = createAssemblerTier(event, "large_cupronickel_assembler", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:assembler"), 32, 8, 1);
	const assemblerKanthal = createAssemblerTier(event, "large_kanthal_assembler", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:assembler"), 128, 16, 2.0);
	const assemblerSuperconductor = createAssemblerTier(event, "large_superconductor_assembler", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:assembler"), 1024, 32, 4.0);
	event.electric(
		"Large Assembler", "large_assembler",
		(tiers) => tiers.add(assemblerCupronickel).add(assemblerKanthal).add(assemblerSuperconductor),
		"frostproof_machine_casing", "assembler", true, false, false
	);
	const maceratorCupronickel = createMaceratorTier(event, "large_cupronickel_macerator", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:macerator"), 32, 8, 1);
	const maceratorKanthal = createMaceratorTier(event, "large_kanthal_macerator", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:macerator"), 128, 16, 2.0);
	const maceratorSuperconductor = createMaceratorTier(event, "large_superconductor_macerator", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:macerator"), 1024, 32, 4.0);
	event.electric(
		"Large Advanced Maceration Plant", "large_macerator",
		(tiers) => tiers.add(maceratorCupronickel).add(maceratorKanthal).add(maceratorSuperconductor),
		"frostproof_machine_casing", "macerator", true, false, false
	);
	const chemicalCupronickel = createChemicalTier(event, "large_cupronickel_chemical_reactor", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:chemical_reactor"), 32, 8, 1);
	const chemicalKanthal = createChemicalTier(event, "large_kanthal_chemical_reactor", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:chemical_reactor"), 128, 16, 2.0);
	const chemicalSuperconductor = createChemicalTier(event, "large_superconductor_chemical_reactor", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:chemical_reactor"), 1024, 32, 4.0);
	event.electric(
		"Large Advanced Chemistry Tank", "large_chemical_reactor",
		(tiers) => tiers.add(chemicalCupronickel).add(chemicalKanthal).add(chemicalSuperconductor),
		"frostproof_machine_casing", "chemical_reactor", true, false, false
	);
	const mixerCupronickel = createMixerTier(event, "large_cupronickel_mixer", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:mixer"), 32, 8, 1);
	const mixerKanthal = createMixerTier(event, "large_kanthal_mixer", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:mixer"), 128, 16, 2.0);
	const mixerSuperconductor = createMixerTier(event, "large_superconductor_mixer", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:mixer"), 1024, 32, 4.0);
	event.electric(
		"Large Mixing Plant", "large_mixer",
		(tiers) => tiers.add(mixerCupronickel).add(mixerKanthal).add(mixerSuperconductor),
		"frostproof_machine_casing", "mixer", true, false, false
	);
	const packerCupronickel = createPackerTier(event, "large_cupronickel_packer", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:packer"), 32, 8, 1);
	const packerKanthal = createPackerTier(event, "large_kanthal_packer", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:packer"), 128, 16, 2.0);
	const packerSuperconductor = createPackerTier(event, "large_superconductor_packer", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:packer"), 1024, 32, 4.0);
	event.electric(
		"Large Packing Machine", "large_packer",
		(tiers) => tiers.add(packerCupronickel).add(packerKanthal).add(packerSuperconductor),
		"frostproof_machine_casing", "packer", true, false, false
	);
	const UnpackerCupronickel = createUnPackerTier(event, "large_cupronickel_unpacker", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:unpacker"), 32, 8, 1);
	const UnpackeKanthal = createUnPackerTier(event, "large_kanthal_unpacker", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:unpacker"), 128, 16, 2.0);
	const UnpackeSuperconductor = createUnPackerTier(event, "large_superconductor_unpacker", "modern_industrialization:superconductor_coil", event.getRecipeType("modern_industrialization:unpacker"), 1024, 32, 4.0);
	event.electric(
		"Large Unpacking Machine", "large_unpacker",
		(tiers) => tiers.add(UnpackerCupronickel).add(UnpackeKanthal).add(UnpackeSuperconductor),
		"frostproof_machine_casing", "unpacker", true, false, false
	);
	const shopSteamBasic = createShopTier(event, "shop_basic", "create:andesite_casing", event.getRecipeType("modern_industrialization:shop"), 8, 1, 1);
	const shopElectricBasic = createShopTier(event, "shop_electric", "create:andesite_casing", event.getRecipeType("modern_industrialization:shop"), 32, 1, 1.0);
	const shopElectricUpgraded = createShopTier(event, "shop_electric_upgraded", "modern_industrialization:cupronickel_coil", event.getRecipeType("modern_industrialization:shop"), 256, 4, 4.0);
	const shopElectricMax = createShopTier(event, "shop_electric_max", "modern_industrialization:kanthal_coil", event.getRecipeType("modern_industrialization:shop"), 1024, 16, 8.0);
	event.electricStandalone(
		"Electric Shop", "electric_shop",
		(tiers) => tiers.add(shopElectricBasic).add(shopElectricUpgraded).add(shopElectricMax),
		event.progressBar(83, 33, "arrow"),
		(itemInputs) => itemInputs.addSlots(62, 27, 2, 2),
		(itemOutputs) => itemOutputs.addSlots(109,27,2,2),
		(fluidInputs) => fluidInputs.addSlots(42,27,1,2),
		(fluidOutputs) => fluidOutputs.addSlots(149,27,1,2),
		"spelter_casing", "shop", true, false, false
	);
	
	event.steamStandalone(
		"Basic Shop", "steam_shop",
		(tiers) => tiers.add(shopSteamBasic),
		event.progressBar(83, 33, "arrow"),
		(itemInputs) => itemInputs.addSlots(62, 27, 2, 2),
		(itemOutputs) => itemOutputs.addSlots(109,27,2,2),
		(fluidInputs) => fluidInputs.addSlots(42,27,1,2),
		(fluidOutputs) => fluidOutputs.addSlots(149,27,1,2),
		"spelter_casing", "shop", true, false, false
	

	);



});
