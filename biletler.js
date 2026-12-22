// Dinləmə biletləri. Yeni bilet üçün siyahıya eyni formatda element əlavə et.
// text içində {1} = 1 nömrəli boşluq; time = [başlanğıc, son] saniyə ilə (səs faylında).
const BILETLER = [
  {
    id: 1,
    title: "Bilet 1",
    task: "Listen to Tore (T) and Ken (K) and complete the conversation.",
    track: "ST-Track 04",
    audio: "audio/bilet-1.mp3",
    answers: ["'re working", "'m going", "are you going", "go", "'m flying", "Do you work", "do", "work", "on the helicopter", "'m flying"],
    lines: [
      { who: "T", time: [0.3, 3.05], text: "Hi, Ken. How are things on your rig?" },
      { who: "K", time: [3.6, 7.75], text: "Hi, Tore. Well, we {1} very hard at the moment. But I {2} on leave tomorrow." },
      { who: "T", time: [8.3, 11.33], text: "That's great. Where {3}? Back home?" },
      { who: "K", time: [11.88, 15.74], text: "I usually {4} home to Nigeria. But this time I {5} to France for a holiday." },
      { who: "T", time: [16.29, 20.96], text: "Ah, fantastic. {6} two weeks on, two weeks off?" },
      { who: "K", time: [21.51, 24.26], text: "No, I {7} three on and three off. How about you?" },
      { who: "T", time: [24.81, 26.47], text: "I {8} two two." },
      { who: "K", time: [27.02, 27.99], text: "When's your next leave?" },
      { who: "T", time: [28.54, 32.29], text: "I'm {9} right now! I {10} to Norway!" }
    ]
  },
  {
    id: 2,
    title: "Bilet 2",
    task: "Listen to how Lisa diagnoses the problem. Complete the statements.",
    track: "ST-Track 20",
    audio: "audio/bilet-2.mp3",
    answers: ["password box", "computer", "screen resolution settings", "email program", "attachments", "firewall", "pop-ups", "electronic device", "connection", "IP address"],
    lines: [
      { who: "L", time: [0.30, 2.59], text: "You must have checked the remember {1}." },
      { who: "L", time: [3.59, 7.07], text: "Your {2} must be using the wrong {3}." },
      { who: "L", time: [8.07, 10.93], text: "Your {4} may be blocking the {5}." },
      { who: "L", time: [11.93, 14.38], text: "Your {6} might be blocking the {7}." },
      { who: "L", time: [15.38, 19.00], text: "Another {8} could be interfering with the {9}." },
      { who: "L", time: [20.00, 24.06], text: "You must have given the computer a different {10} from the router." }
    ]
  },
  {
    id: 3,
    title: "Bilet 3",
    task: "Listen to the interview and complete this transcript with the correct words.",
    track: "ST-Track 28",
    audio: "audio/bilet-3.mp3",
    answers: ["advantages", "strength", "drawbacks", "disadvantages", "weakness", "that", "suggest", "could", "would", "should"],
    lines: [
      { who: "I", time: [0.30, 3.02], text: "So what are the {1} of the Snakebot?" },
      { who: "P1", time: [3.62, 8.84], text: "Well, its main {2} is that it can twist around things like girders, pipes and scaffolding." },
      { who: "I", time: [9.44, 14.21], text: "Excellent. So, would you say that it has any {3}, or {4}?" },
      { who: "P1", time: [14.81, 18.82], text: "Yes, its main {5} is {6} you have to control every movement with a joystick." },
      { who: "I", time: [19.42, 23.01], text: "So, in the future, how would you {7} that it {8} be improved?" },
      { who: "P1", time: [23.61, 27.50], text: "Well, I {9} suggest that you {10} design a voice-activated Snakebot." }
    ]
  },
  {
    id: 4,
    title: "Bilet 4",
    task: "Listen and complete the explanations about the devices.",
    track: "WB-Track 03",
    audio: "audio/bilet-4.mp3",
    answers: ["motor", "motion sensor", "button", "engine", "charging process", "magnetic strip", "scanner", "unsold goods", "transmitter", "receiver"],
    lines: [
      { who: "", time: [0.30, 3.03], text: "You start the {1} by pressing this button." },
      { who: "", time: [4.03, 9.94], text: "A person coming near the house turns on the light by activating the {2}." },
      { who: "", time: [10.94, 13.71], text: "You switch it on by pressing this {3}." },
      { who: "", time: [14.71, 18.78], text: "The driver starts {4} by turning the key in the lock." },
      { who: "", time: [19.78, 24.68], text: "You start the {5} by plugging in the adapter and switching it on." },
      { who: "", time: [25.68, 29.83], text: "The store protects goods by attaching a {6} to them." },
      { who: "", time: [30.83, 35.59], text: "The sales person deactivates the strips by passing them over {7}." },
      { who: "", time: [36.59, 42.65], text: "A thief will activate the alarm by carrying {8} the {9} and {10}." }
    ]
  },
  {
    id: 5,
    title: "Bilet 5",
    task: "Listen and complete the sentences.",
    track: "WB-Track 08",
    audio: "audio/bilet-5.mp3",
    answers: ["nearest star", "hemisphere", "Japanese ship", "seabed", "mineral hardness", "scale", "silver", "glass", "gases", "oxygen"],
    lines: [
      { who: "", time: [0.30, 10.19], text: "The {1} that can be seen with the naked eye is called Alpha Centauri. It is 4.36 light years away and can be seen from the southern {2}." },
      { who: "", time: [11.39, 20.53], text: "A {3} sent down an unnamed probe to the deepest point on the {4} at a place called the Marianas Trench in the Pacific Ocean." },
      { who: "", time: [21.73, 35.80], text: "The Mohs scale of {5} was created in 1812. It ranges from talc, which is number one on the {6}, to diamond, which is number ten. {7} is the softest of the three materials and {8} is the hardest." },
      { who: "", time: [37.00, 45.02], text: "The most common of these three {9} is nitrogen. Hydrogen is less common than {10} and is the least common of these three gases." }
    ]
  }
];
