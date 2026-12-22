// "Fill in the gaps" biletləri. {söz} = boşluq və onun düzgün cavabı.
// Söz bankı hər biletin öz cavablarından avtomatik yığılır.
// Cavablar vərəqdəki kimidir (yazı səhvləri də daxil olmaqla).
const BOSLUQ_BILETLERI = [
  { id: 1, items: [
    "This steam is heated above the temperature of {saturated} corresponding to the pressure.",
    "Superheated steam results in decreased steam {rated}.",
    "In some installations {reheat} is used.",
    "Air for combustion is {supplied} to the burner.",
    "The air supplied {passes} through vanes.",
    "A part of the steam boiler that protects the furnace walls from high temperatures is the {screen}.",
    "A device of the steam power plant that converts steam into water is the {condenser}.",
    "The stuffing box consists of {packings}.",
    "The 2-casing units predominate for {ship propulsion}.",
    "A part of the turbine where the live steam enters is the {throttle valve}."
  ] },
  { id: 2, items: [
    "A part of the steam boiler that protects the furnace walls from high temperatures is the {screen}.",
    "A device of the steam power plant that converts steam into water is the {condenser}.",
    "The stuffing box consists of {packings}.",
    "The 2-casing units predominate for {ship propulsion}.",
    "A part of the turbine where the live steam enters is the {throttle valve}.",
    "This steam is heated above the temperature of {saturated} corresponding to the pressure.",
    "Superheated steam results in decreased steam {rates}.",
    "In some installations {reheat} is used.",
    "Air for combustion is {supplied} to the burner.",
    "The air supplied {passes} through vanes."
  ] },
  { id: 3, items: [
    "Gears are used to transmit {rotary motion} from one shaft to another.",
    "A {double-reduction} gear provides the necessary speed reduction.",
    "Conventional practice {employs} two compound turbines driving the propeller.",
    "The burner atomization {quality} and {reliability} in operation are high.",
    "{rotary atomizers} are electrically driven.",
    "The steam {expands} through stationary nozzles.",
    "Various devices are necessary for {operation} of the turbine unit.",
    "The steam expands through the nozzles and the pressure {drops}.",
    "Having passed through the nozzles, the steam jet has maximum possible {velosity}.",
    "The steam {impinges} against the moving blades and causes rotation."
  ] },
  { id: 4, items: [
    "The steam {expands} through stationary nozzles.",
    "Various devices are necessary for {operation} of the turbine unit.",
    "The steam expands through the nozzles and the pressure {drops}.",
    "Having passed through the nozzles, the steam jet has maximum possible {velosity}.",
    "The steam {impinges} against the moving blades and causes rotation.",
    "Gears are used to transmit {rotary motion} from one shaft to another.",
    "A {double-reduction} gear provides the necessary speed reduction.",
    "Conventional practice {employs} two compound turbines driving the propeller.",
    "The burner atomization {quality} and {reliability} in operation are high.",
    "{rotary atomizers} are electrically driven."
  ] },
  { id: 5, items: [
    "A part of the steam boiler that burns fuel is the {furnace}.",
    "A device of the boiler that heats the feed water is the {economizer}.",
    "A part of the steam power plant that converts water into steam is the {condenser}.",
    "A device of the steam boiler that heats the steam is the {superheater}.",
    "A device of the steam boiler that heats the air for combustion is the {air heater}.",
    "{rotary atomizer} are electrically driven.",
    "The {impeller} is keyed onto the shaft by means of a key.",
    "The guide bushing is lubricated by means of a {grease lubricator}.",
    "A device which controls the speed of turbine rotation is {governor}.",
    "Couplings provide for slight {expansion} of various parts."
  ] },
  { id: 6, items: [
    "{rotary motion} are electrically driven.",
    "The {impeller} is keyed onto the shaft by means of a key.",
    "The guide bushing is lubricated by means of a {grease lubricator}.",
    "A device which controls the speed of turbine rotation is {governor}.",
    "Couplings provide for slight {expansion} of various parts.",
    "A part of the steam boiler that burns fuel is the {furnace}.",
    "A device of the boiler that heats the feed water is the {economizer}.",
    "A part of the steam power plant that converts water into steam is the {condenser}.",
    "A device of the steam boiler that heats the steam is the {superheater}.",
    "A device of the steam boiler that heats the air for combustion is the {air heater}."
  ] },
  { id: 7, items: [
    "A device in the impulse turbine where the steam expands is the {stationary nozzles}.",
    "A device in the impulse turbine where there is no expansion is the {moving blades}.",
    "A part of the turbine where the steam is leaving is the {exhaust}.",
    "Some misalignment is caused by pipe {strains}.",
    "The rotor {carries} moving blades.",
    "Air for combustion is supplied to the {burner}.",
    "The air supplied {passes} through vanes.",
    "The oil fuel and air {mix} at the atomizer nozzle.",
    "The oil fuel is {supplied} the atomizer.",
    "{rotary atomizers} are electrically driven."
  ] },
  { id: 8, items: [
    "Air for combustion is supplied to the {burner}.",
    "The air supplied {passes} through vanes.",
    "The oil fuel and air {mix} at the atomizer nozzle.",
    "The oil fuel is {supplied} the atomizer.",
    "{rotary atomizers} are electrically driven.",
    "A device in the impulse turbine where the steam expands is the {stationary nozzles}.",
    "A device in the impulse turbine where there is no expansion is the {moving blades}.",
    "A part of the turbine where the steam is leaving is the {exhaust}.",
    "Some misalignment is caused by pipe {strains}.",
    "The rotor {carries} moving blades."
  ] },
  { id: 9, items: [
    "There may be high, {intermediate} and low pressure turbines.",
    "The burner atomization {quality} and {reliability} in operation are high.",
    "{rotary atomizers} are electrically driven.",
    "The {impeller} is keyed onto the shaft by means of a key.",
    "The guide bushing is lubricated by means of a {grease lubricator}.",
    "This steam is heated above the temperature of {saturated} corresponding to the pressure.",
    "Superheated steam results in decreased steam {rates}.",
    "In some installations {reheat} is used.",
    "A part of the turbine where the steam is leaving is the {exhaust}.",
    "Device in the reaction turbine where the expansion takes place are {stationary blades}."
  ] },
  { id: 10, items: [
    "This steam is heated above the temperature of {saturated} corresponding to the pressure.",
    "Superheated steam results in decreased steam {rates}.",
    "In some installations {reheat} is used.",
    "A part of the turbine where the steam is leaving is the {exhaust}.",
    "Device in the reaction turbine where the expansion takes place are {stationary blades}.",
    "There may be high, {intermediate} and low pressure turbines.",
    "The burner atomization {quality} and {reliability} in operation are high.",
    "{rotary atomizers} are electrically driven.",
    "The {impeller} is keyed onto the shaft by means of a key.",
    "The guide bushing is lubricated by means of a {grease lubricators}."
  ] }
];
