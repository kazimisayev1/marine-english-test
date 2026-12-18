// Marine English — Match word with the correct definition
// Answers are exactly as written on the exam sheet.
const EXERCISES = [
  {
    id: 1,
    bank: ["flow", "amount", "fuel", "to be composed", "location", "quality", "ignition", "power plant", "to obtain", "to determine", "resistance", "drum"],
    items: [
      ["The machine or engine that supplies power to a ship, car etc.", "power plant"],
      ["Movement of liquid, gas or electricity", "flow"],
      ["To get something you want", "to obtain"],
      ["A quantity of something such as a substance", "amount"],
      ["A substance such as coal, gas, or oil", "fuel"],
      ["To be formed from a number of substances, parts.", "to be composed"],
      ["To find out the facts about something", "to determine"],
      ["Have a good or bad something is.", "quality"],
      ["A refusal to accept new ideas or changes", "resistance"],
      ["The act of starting to burn.", "ignition"]
    ]
  },
  {
    id: 2,
    bank: ["inclination", "forced", "location", "unit", "to fit", "starboard", "to launch", "shipyard", "drum", "circulation", "port", "amount"],
    items: [
      ["Movement to and from or around something", "circulation"],
      ["Done or produced with effort, exertion, or pressure", "forced"],
      ["A cylindrical container or receptacle.", "drum"],
      ["A deviation from the true vertical or horizontal", "inclination"],
      ["A particular place or position.", "location"],
      ["An enclosed area of land where ships are built and repaired.", "shipyard"],
      ["Set a boat in motion by pushing it or allowing it to roll into the water.", "to launch"],
      ["Put into a suitable state: made ready", "to fit"],
      ["An opening as in a valve seat or valve face for intake or exhaust of a fluid", "port"],
      ["The right side of a ship", "starboard"]
    ]
  },
  {
    id: 3,
    bank: ["duct", "to prove", "to heat", "rapid", "vane", "piston", "to decrease", "quality", "fan", "spray", "atomizer", "shipyard"],
    items: [
      ["A device for emitting water, perfume, or other liquids as a fine spray.", "atomizer"],
      ["A broad blade", "vane"],
      ["An action characterized by great speed.", "rapid"],
      ["Liquid that is blown or driven through the air in the form of tiny drops.", "spray"],
      ["The quality of being hot; high temperature.", "to heat"],
      ["Make or become smaller or fewer in size, amount, intensity, or degree.", "to decrease"],
      ["How good or bad something is.", "quality"],
      ["To show the truth or correctness", "to prove"],
      ["An apparatus with rotating blades", "fan"],
      ["A tube or passageway in a building or machine for air, liquid, etc.", "duct"]
    ]
  },
  {
    id: 4,
    bank: ["to generate", "auxiliary", "sludge", "solution", "blade", "chamber", "engine", "to ignite", "keen", "uncover", "boiler", "vane"],
    items: [
      ["A tank for generating steam under pressure in a steam engine.", "boiler"],
      ["Offering or providing help", "auxiliary"],
      ["To produce something or cause something to be produce", "to generate"],
      ["Thick, soft, wet mud", "sludge"],
      ["A liquid mixture in which the minor component is uniformly distributed within the major component", "solution"],
      ["Remove a cover or covering from.", "uncover"],
      ["Very strong and sensitive, highly developed", "keen"],
      ["A small space inside something", "chamber"],
      ["A machine with moving parts that converts power into motion.", "engine"],
      ["Catch fire or cause to catch fire.", "to ignite"]
    ]
  },
  {
    id: 5,
    bank: ["fuel", "to repair", "steady", "space", "burner", "to restrict", "to replace", "to be composed", "proper", "sufficient", "piping", "impeller"],
    items: [
      ["Lengths of pipe made of metal, plastic, or other materials.", "piping"],
      ["As much as is needed for a particular purpose", "sufficient"],
      ["Right, suitable or correct", "proper"],
      ["Restore something damaged, faulty, or worn to a good condition.", "to repair"],
      ["A substance such as coal, gas, or oil", "fuel"],
      ["To be formed from a number of substances, parts.", "to be composed"],
      ["To put something new in the place of", "to replace"],
      ["Not changing; regular and established.", "steady"],
      ["To limit the amount", "to restrict"],
      ["The amount of an area that is empty or available for use", "space"]
    ]
  },
  {
    id: 6,
    bank: ["to drive", "engine", "to eliminate", "amount", "failure", "to withstand", "to generate", "auxiliary", "extend", "to ignite", "boiler", "propeller"],
    items: [
      ["Offering or providing help", "auxiliary"],
      ["To produce something or cause something to be produce", "to generate"],
      ["Offer strong resistance or opposition to.", "to withstand"],
      ["A state of inability to perform a normal function", "failure"],
      ["Completely remove or get rid of something", "to eliminate"],
      ["Cause to cover a wider area; make larger.", "extend"],
      ["A machine with moving parts that converts power into motion.", "engine"],
      ["Catch fire or cause to catch fire.", "to ignite"],
      ["Operate and control the direction and speed of a motor vehicle.", "to drive"],
      ["A mechanical device for propelling a boat or aircraft", "propeller"]
    ]
  },
  {
    id: 7,
    bank: ["feature", "exhaust", "chamber", "solution", "uncover", "keen", "to improve", "scale", "structure", "compressor", "sludge", "pump"],
    items: [
      ["Relating to or forming part of the structure of a building or other item", "structure"],
      ["A distinctive attribute or aspect of something.", "feature"],
      ["Waste gases or air expelled from an engine, turbine of its operation.", "exhaust"],
      ["Make or become better.", "to improve"],
      ["A machine used to supply air or other gas at increased pressure, e.g. to power a gas turbine.", "compressor"],
      ["Thick, soft, wet mud", "sludge"],
      ["A liquid mixture in which the minor component is uniformly distributed within the major component", "solution"],
      ["Remove a cover or covering from.", "uncover"],
      ["Very strong and sensitive, highly developed", "keen"],
      ["A small space inside something", "chamber"]
    ]
  },
  {
    id: 8,
    bank: ["atomizer", "output", "evaporate", "burner", "power plant", "to remove", "to employ", "flow", "centrifugal", "to obtain", "chamber", "furnace"],
    items: [
      ["The part of a furnace where the flame or heat is produced", "burner"],
      ["To change from a liquid into a gas", "evaporate"],
      ["The power, energy, or other results supplied by a device or system.", "output"],
      ["The machine or engine that supplies power to a ship, car etc.", "power plant"],
      ["Movement of liquid, gas or electricity", "flow"],
      ["Take something away or off from the position occupied.", "to remove"],
      ["To make use of something", "to employ"],
      ["Moving or tending to move away from a center", "centrifugal"],
      ["A device for emitting water, perfume, or other liquids as a fine spray.", "atomizer"],
      ["To get something you want", "to obtain"]
    ]
  },
  {
    id: 9,
    bank: ["remote", "collapse", "level", "refractory", "piping", "boiler", "strainer", "lined", "suction", "to withstand", "failure", "port"],
    items: [
      ["To break apart and fall down suddenly.", "collapse"],
      ["Controlled indirectly or from a distance.", "remote"],
      ["A specific height", "level"],
      ["Of a substance resistant to heat; hard to melt or fuse.", "refractory"],
      ["A long narrow mark on a surface", "lined"],
      ["A device having holes punched in it for separating solid matter from a liquid.", "strainer"],
      ["Lengths of pipe made of metal, plastic, or other materials.", "piping"],
      ["The production of a partial vacuum by the removal of air", "suction"],
      ["Offer strong resistance or opposition to.", "to withstand"],
      ["A state of inability to perform a normal function", "failure"]
    ]
  },
  {
    id: 10,
    bank: ["compressor", "steady", "to repair", "proper", "to replace", "engine", "propeller", "to generate", "to improve", "to restrict", "space", "amount"],
    items: [
      ["To produce something or cause something to be produce", "to generate"],
      ["A machine with moving parts that converts power into motion.", "engine"],
      ["Right, suitable or correct", "proper"],
      ["Restore something damaged, faulty, or worn to a good condition.", "to repair"],
      ["To put something new in the place of", "to replace"],
      ["Not changing; regular and established.", "steady"],
      ["To limit the amount", "to restrict"],
      ["The amount of an area that is empty or available for use", "space"],
      ["Make or become better.", "to improve"],
      ["A machine used to supply air or other gas at increased pressure, e.g. to power a gas turbine.", "compressor"]
    ]
  }
];
