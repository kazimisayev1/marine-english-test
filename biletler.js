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
  }
];
