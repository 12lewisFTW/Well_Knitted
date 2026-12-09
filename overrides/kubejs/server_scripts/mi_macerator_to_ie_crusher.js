ServerEvents.recipes(event => {
    // Remove all existing Immersive Engineering Crusher recipes
    event.remove({ type: 'immersiveengineering:crusher' });

    event.forEachRecipe({ type: 'modern_industrialization:macerator' }, recipe => {
        let json = JSON.parse(recipe.json.toString());

        // Normalize item_inputs and item_outputs to arrays
        let inputs = Array.isArray(json.item_inputs) ? json.item_inputs : (json.item_inputs ? [json.item_inputs] : []);
        let outputs = Array.isArray(json.item_outputs) ? json.item_outputs : (json.item_outputs ? [json.item_outputs] : []);

        // Skip recipes without valid single-item inputs/outputs
        if (inputs.length !== 1 || outputs.length === 0) return;
        let mainInput = inputs[0];
        if ((mainInput.amount || mainInput.count || 1) > 1) return;

        // Format 1.21.1 IE Crusher input
        let ieInput = {};
        if (mainInput.tag) {
            ieInput.tag = mainInput.tag;
        } else if (mainInput.item || mainInput.id) {
            ieInput.item = mainInput.item || mainInput.id;
        } else {
            return;
        }

        // Format 1.21.1 IE Crusher primary output
        let firstOut = outputs[0];
        let firstOutId = firstOut.item || firstOut.id;
        if (!firstOutId) return;

        let primaryCount = firstOut.amount || firstOut.count || 1;
        let secondaries = [];

        // Loop through remaining outputs
        for (let i = 1; i < outputs.length; i++) {
            let sec = outputs[i];
            let secId = sec.item || sec.id;
            if (!secId) continue;

            let chance = sec.probability !== undefined ? sec.probability : 1.0;
            let count = sec.amount || sec.count || 1;

            // Merge guaranteed (100%) overflow of the primary item into the primary result count
            if (secId === firstOutId && chance >= 1.0) {
                primaryCount += count;
            } else {
                // Otherwise add to IE Crusher secondaries
                for (let c = 0; c < count; c++) {
                    secondaries.push({
                        chance: chance,
                        output: { id: secId }
                    });
                }
            }
        }

        let ieResult = {
            id: firstOutId,
            count: primaryCount
        };

        // Scale IE energy cost from MI EU & duration
        let energy = Math.max(1600, (json.eu || 2) * (json.duration || 200) * 8);
        let recipePath = String(recipe.getId()).split(':')[1];

        // Register the custom 1.21.1 IE Crusher recipe
        event.custom({
            type: 'immersiveengineering:crusher',
            input: ieInput,
            result: ieResult,
            secondaries: secondaries,
            energy: energy
        }).id(`kubejs:ie_crusher_from_mi/${recipePath}`);
    });
});
