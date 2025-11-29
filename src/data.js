
const topics = [
  {
    title: "Physical Quantities and Measurement",
    summary: "Physical quantities are measurable properties such as length, mass, time, and temperature, and they are classified as either scalar (having magnitude only) or vector (having magnitude and direction). These quantities are measured using standard SI units—for example, metre (m) for length and kilogram (kg) for mass. Accurate measurement requires appropriate instruments such as rulers, vernier calipers, micrometers, and stopwatches. Errors like parallax error, zero error, and instrumental error can affect results, so proper measurement techniques and correct positioning of the observer are essential for accuracy.",
    questions: [
      { question: "Which is a vector?", options:["Mass","Temperature","Velocity"], answer:2 },
      { question: "SI unit of length?", options:["Metre","Centimetre","Millimetre"], answer:0 },
      { question: "Tool for wire diameter?", options:["Ruler","Vernier caliper","Micrometer"], answer:2 },
      { question: "Accuracy means?", options:["Consistency","Closeness to true value","Sig figs"], answer:1 },
      { question: "Parallax error occurs when?", options:["Faulty tool","Eye misaligned","Short ruler"], answer:1 }
    ]
  },
  {
    title: "Motion",
    summary: "Motion is the change in position of an object over time, and it is described using quantities such as distance, displacement, speed, velocity, and acceleration. Speed is the distance travelled per unit time, while velocity includes both speed and direction. Acceleration refers to the rate of change of velocity. Motion can be analysed using distance–time and velocity–time graphs, where the gradient of a distance–time graph gives speed, and the gradient of a velocity–time graph indicates acceleration. The area under a velocity–time graph represents the distance travelled, helping us understand how objects move in real-life situations.",
    questions: [
      { question: "Speed is defined as?", options:["Displacement per time","Distance per time","Increase in velocity"], answer:1 },
      { question: "Velocity differs from speed because it has?", options:["Direction","Greater magnitude","A fixed value"], answer:0 },
      { question: "Acceleration is?", options:["Distance ÷ time","Change in velocity per time","Speed × time"], answer:1 },
      { question: "Gradient of a distance–time graph gives?", options:["Acceleration","Speed","Momentum"], answer:1 },
      { question: "Area under a velocity–time graph represents?", options:["Force","Distance travelled","Power"], answer:1 }
    ]
  },
  {
    title: "Mass and weight",
    summary: "Mass is the amount of matter an object contains and remains constant regardless of location, while weight is the force exerted on that mass due to gravity. Mass is a scalar quantity measured in kilograms (kg), whereas weight is a vector quantity measured in newtons (N) and calculated using the formula, W=mg. Gravitational field strength on Earth is 9.8m/s^2",
    questions: [
      { question: "Mass is measured in?", options:["Newtons","Kilograms","Pascals"], answer:1 },
      { question: "Weight is a?", options:["Scalar quantity","Vector quantity","Fixed quantity"], answer:1 },
      { question: "The formula for weight is?", options:["W = mv","W = mg","W = m/v"], answer:1 },
      { question: "If gravity decreases, an object's?", options:["Mass decreases","Weight decreases","Weight increases"], answer:1 },
      { question: "Gravitational field strength on Earth is approximately?", options:["2 m/s²","10 m/s²","100 m/s²"], answer:1 }
    ]
  },
  {
    title: "Density",
    summary: "It describes how closely packed the particles in a material are—substances with high density have particles packed tightly together, while those with low density have more spacing between particles. Density determines whether an object sinks or floats in a fluid: an object will sink if its density is greater than that of the fluid. The density of regular solids can be found by measuring mass and calculating volume from dimensions, while irregular objects often use the water displacement method to determine their volume. Density is defined as mass/vol.",
    questions: [
      { question: "Density is defined as?", options:["Mass × volume","Mass ÷ volume","Volume ÷ mass"], answer:1 },
      { question: "The SI unit of density is?", options:["kg/m³","kg","N/m³"], answer:0 },
      { question: "If an object sinks in water, its density is?", options:["Less than water","Equal to water","Greater than water"], answer:2 },
      { question: "Volume of an irregular object is best found using?", options:["Ruler","Water displacement","Stopwatch"], answer:1 },
      { question: "Low density means particles are?", options:["Packed tightly","Far apart","Electrically charged"], answer:1 }

    ]
  },
  {
    title: "Forces",
    summary: "A force is a push or pull that can change the shape, speed, or direction of an object. Forces may be contact forces, such as friction and tension, or non-contact forces like gravity and magnetism. When multiple forces act on an object, the resultant force determines its motion: balanced forces keep an object at rest or moving at constant speed, while unbalanced forces cause acceleration. According to Newton’s laws, a force is required to change motion, and it can be calculated using F=ma.Friction opposes motion, air resistance slows moving objects, and reaction forces act perpendicular to surfaces, all playing key roles in everyday interactions. Force is measured in Newtons. Newton’s First Law states that an object will stay at rest or move at constant speed in a straight line unless a resultant force acts on it. Newton’s Second Law states that the acceleration of an object depends on the force applied and its mass.",
    questions: [
      { question: "Force is measured in?", options:["Joules","Newtons","Watts"], answer:1 },
      { question: "A resultant force causes an object to?", options:["Stay at rest","Accelerate","Loose mass"], answer:1 },
      { question: "Balanced forces mean an object will?", options:["Accelerate","Stop immediately","Move at constant speed or stay at rest"], answer:2 },
      { question: "Friction acts in the?", options:["Same direction as motion","Opposite direction to motion","Upwards"], answer:1 },
      { question: "The formula F = ma is from?", options:["Newton’s 1st law","Newton’s 2nd law","Newton’s 3rd law"], answer:1 }

    ]
  },
  {
    title: "Momentum",
    summary: "Momentum is the quantity of motion an object has and is defined as the product of its mass and velocity P= mv. It is a vector quantity, meaning it has both magnitude and direction. The principle of conservation of momentum states that in a closed system, the total momentum before a collision or interaction is equal to the total momentum after, provided no external forces act. This principle helps explain the behaviour of objects during collisions, whether elastic (where objects bounce apart) or inelastic (where objects stick together). Momentum is fundamental in understanding impacts, safety features in vehicles, and many real-life interactions involving moving bodies.",
    questions: [
      { question: "Momentum is defined as?", options:["Mass + velocity","Mass × velocity","Mass ÷ velocity"], answer:1 },
      { question: "Momentum is a?", options:["Scalar quantity","Vector quantity","Constant everywhere"], answer:1 },
      { question: "SI unit of momentum is?", options:["kg m/s","Newton","Joule"], answer:0 },
      { question: "Momentum is conserved in?", options:["Only elastic collisions","All collisions with no external force","Only explosions"], answer:1 },
      { question: "If velocity doubles, momentum?", options:["Halves","Doubles","Becomes zero"], answer:1 }

    ]
  },
  {
    title: "Energy, work and power",
    summary: "Energy is the ability to do work and exists in various forms such as kinetic, potential, thermal, and chemical energy. Work is done when a force moves an object in the direction of the force and is calculated using W=F*d Power is the rate at which work is done or energy is transferred, given by P=W/t Kinetic energy depends on mass and velocity while gravitational potential energy depends on mass, gravity, and height . In all processes, energy is conserved but can be transformed from one form to another, and systems that convert energy more effectively are said to be more efficient.",
    questions: [
      { question: "Work is done when?", options:["Time passes","A force moves an object","Mass increases"], answer:1 },
      { question: "SI unit of energy is?", options:["Watt","Joule","Newton"], answer:1 },
      { question: "Power is defined as?", options:["Work done per unit time","Force per unit time","Energy × distance"], answer:0 },
      { question: "Kinetic energy increases when?", options:["Velocity increases","Mass decreases","Time increases"], answer:0 },
      { question: "The formula for gravitational potential energy is?", options:["½mv²","Fd","mgh"], answer:2 }

    ]
  },
  {
    title: "Pressure",
    summary: "Pressure is the force applied per unit area and is calculated using the formula P=F/A It is measured in pascals (Pa). Pressure increases when a force becomes larger or when it is applied over a smaller area, which is why sharp objects cut more easily. In liquids, pressure increases with depth because of the weight of the liquid above, and it acts equally in all directions. Atmospheric pressure, on the other hand, decreases with increasing altitude.",
    questions: [
      { question: "Pressure is defined as?", options:["Force ÷ area","Area ÷ force","Force × distance"], answer:0 },
      { question: "SI unit of pressure is?", options:["Newton","Pascal","Joule"], answer:1 },
      { question: "Pressure in a liquid increases when?", options:["Depth decreases","Depth increases","Gravity decreases"], answer:1 },
      { question: "Higher pressure is produced by?", options:["Large area, small force","Small area, large force","Large area, large force"], answer:1 },
      { question: "Atmospheric pressure?", options:["Increases with height","Decreases with height","Remains constant everywhere"], answer:1 }

    ]
  }
];

export default topics;
