/* Melvin Tabitha — portfolio
   Events & Experiences: the content. js/events.js turns this list into the
   cards, so adding an event means adding one entry here, nothing else.

   Each event:
     id        short unique name, used for element ids
     kind      the badge on the photo: what I did (Organised, Moderated, Spoke,
               Represented, Facilitated, Pitched, Took part)
     title     event name
     role      my role, exactly as it was
     location  venue and city
     date      as shown, e.g. "10–13 Sep 2026"
     datetime  machine-readable start date, YYYY-MM-DD (also sets the order:
               newest first)
     summary   paragraphs, first person. The first one shows on the card; the
               rest open with "Read more".
     skills    a few skills the experience actually shows
     cover     the card picture (a smaller copy of the first photo)
     media     photos (and optionally one video) for the viewer:
               { src, w, h, alt }  or  { type: "video", src, poster, w, h, alt }

   Photos live in assets/img/events/<id>/. Keep them under ~1400px wide. */
window.PORTFOLIO_EVENTS = [
  {
    id: "okx-campus-tour",
    kind: "Organised",
    title: "OKX Campus Tour × Tether",
    role: "Event Organiser",
    location: "Meru University of Science and Technology, Meru",
    date: "20 Nov 2026",
    datetime: "2026-11-20",
    summary: [
      "OKX partnered with Tether to bring practical cryptocurrency education to university campuses across Africa, and I organised the tour’s stop at Meru University. The session introduced students to cryptocurrency and stablecoins, focusing on USDT and what it means for African students and freelancers in everyday financial life.",
      "Owning the event meant bringing an external partner’s programme to my campus and making it work for the students in the room. The session moved from the basics of stablecoins to a live demonstration of creating and funding an OKX account and making a USDT transfer, with practical cost comparisons along the way.",
      "It closed with a look at Web3 careers in development, marketing, community leadership and campus ambassadorship, followed by an open Q&A, quizzes and rewards. Organising it showed me a different way to build a technology community: creating the space where students can learn about an emerging technology first-hand.",
    ],
    skills: ["Event planning", "Coordination", "Partner collaboration", "Community building", "Communication"],
    cover: { src: "assets/img/events/okx-campus-tour/cover.jpg", w: 760, h: 507 },
    media: [
      { src: "assets/img/events/okx-campus-tour/01.jpg", w: 1280, h: 854, alt: "The OKX Campus Tour team standing in front of a Tether USDT banner at Meru University" },
      { src: "assets/img/events/okx-campus-tour/02.jpg", w: 1368, h: 912, alt: "Students seated outdoors facing the event team during the OKX Campus Tour session" },
      { src: "assets/img/events/okx-campus-tour/03.jpg", w: 1368, h: 912, alt: "The event team introduced to the audience at the OKX Campus Tour" },
      { src: "assets/img/events/okx-campus-tour/04.jpg", w: 1400, h: 641, alt: "Two members of the team posing beside the Tether USDT banner" },
    ],
  },
  {
    id: "inuka-mombasa-2026",
    kind: "Moderated",
    title: "INUKA Mombasa 2026: “Lead from Within”",
    role: "Panel Moderator",
    location: "Swahilipot Hub, Mombasa",
    date: "10–13 Sep 2026",
    datetime: "2026-09-10",
    summary: [
      "INUKA Mombasa was a four-day youth leadership programme at Swahilipot Hub. I moderated its panel “Lead from Within”, a conversation on self-awareness, resilience, personal values, mental wellbeing and purpose-driven leadership.",
      "It was my first time moderating a panel. I was nervous, said yes anyway and took the stage: guiding the discussion between the panellists, keeping the conversation focused and drawing out their different perspectives for the audience.",
      "The theme turned out to describe the experience itself. Leadership often begins with self-awareness, and growth sometimes means stepping into an opportunity before you feel completely ready.",
    ],
    skills: ["Public speaking", "Panel moderation", "Facilitation", "Initiative", "Leadership"],
    cover: { src: "assets/img/events/inuka-mombasa-2026/cover.jpg", w: 760, h: 506 },
    media: [
      { src: "assets/img/events/inuka-mombasa-2026/01.jpg", w: 1400, h: 933, alt: "The “Lead from Within” panel seated on stage in front of the audience at Swahilipot Hub" },
      { src: "assets/img/events/inuka-mombasa-2026/02.jpg", w: 1400, h: 933, alt: "The panel in discussion on stage at INUKA Mombasa" },
      { src: "assets/img/events/inuka-mombasa-2026/03.jpg", w: 1400, h: 933, alt: "Speakers standing on stage after the panel at INUKA Mombasa" },
      { src: "assets/img/events/inuka-mombasa-2026/04.jpg", w: 1400, h: 933, alt: "A speaker addressing the room beside a Leadership Impact banner" },
      { src: "assets/img/events/inuka-mombasa-2026/05.jpg", w: 1400, h: 933, alt: "The audience listening to the panel at Swahilipot Hub" },
      { src: "assets/img/events/inuka-mombasa-2026/06.jpg", w: 1400, h: 933, alt: "A full room at Swahilipot Hub during INUKA Mombasa" },
      { src: "assets/img/events/inuka-mombasa-2026/07.jpg", w: 1400, h: 933, alt: "A speaker with a microphone on stage at INUKA Mombasa" },
    ],
  },
  {
    id: "mekatilili-wa-menza",
    kind: "Spoke",
    title: "Mekatilili wa Menza Girls’ Secondary School",
    role: "Guest Speaker",
    location: "Mombasa, Kenya",
    date: "9 Sep 2026",
    datetime: "2026-09-09",
    summary: [
      "I volunteered to speak to the students of Mekatilili wa Menza Girls’ Secondary School in Mombasa, because I believed my story could make a difference to someone in that room.",
      "I shared my personal journey and the experiences that shaped it, with one central message: your current circumstances do not have to determine your future. Standing in front of the students took me back to my own high school days, when I would listen to visitors and wonder what was possible beyond school.",
      "The visit deepened my appreciation for mentorship and storytelling, and for how an honestly shared experience can widen what young people believe is possible for them.",
    ],
    skills: ["Public speaking", "Mentorship", "Storytelling", "Youth empowerment", "Community engagement"],
    cover: { src: "assets/img/events/mekatilili-wa-menza/cover.jpg", w: 760, h: 428 },
    media: [
      { type: "video", src: "assets/img/events/mekatilili-wa-menza/talk.mp4", poster: "assets/img/events/mekatilili-wa-menza/poster.jpg", w: 476, h: 846, alt: "Video from the school visit: the entrance of Mekatilili wa Menza Girls’ Secondary School, then the talk with the students" },
    ],
  },
  {
    id: "csa-africa-uon",
    kind: "Represented",
    title: "CSA Africa Alumni & Stakeholder Engagement",
    role: "CSA Africa Alumni Representative",
    location: "University of Nairobi, Nairobi",
    date: "7 Sep 2026",
    datetime: "2026-09-07",
    summary: [
      "Computer Science Academy Africa held an alumni and stakeholder engagement at the University of Nairobi, and I took part as one of the programme’s alumni.",
      "I sat at the table with university stakeholders, including the Dean of Students, and shared part of my journey: how CSA Africa contributed to my growth beyond technical knowledge. I also reconnected with fellow alumni and listened to what they have gone on to do since completing the programme.",
      "Those conversations made the long-term value of the programme concrete. Mentorship, exposure, relationships and confidence keep paying off long after the final session. It also gave me valuable exposure to stakeholder engagement, and to the conversation around technology education and alumni development.",
    ],
    skills: ["Stakeholder engagement", "Professional communication", "Networking", "Representation"],
    cover: { src: "assets/img/events/csa-africa-uon/cover.jpg", w: 760, h: 428 },
    media: [
      { src: "assets/img/events/csa-africa-uon/01.jpg", w: 1400, h: 788, alt: "CSA Africa alumni and University of Nairobi stakeholders in conversation around a boardroom table" },
      { src: "assets/img/events/csa-africa-uon/02.jpg", w: 1400, h: 788, alt: "CSA Africa alumni with university staff outside the Faculty of Science and Technology registrar’s office" },
      { src: "assets/img/events/csa-africa-uon/03.jpg", w: 787, h: 1400, alt: "Three participants seated at the boardroom table at the University of Nairobi" },
      { src: "assets/img/events/csa-africa-uon/04.jpg", w: 1400, h: 788, alt: "A CSA Africa alum seated in a University of Nairobi studio beside a CSA Africa banner" },
      { src: "assets/img/events/csa-africa-uon/05.jpg", w: 1400, h: 788, alt: "A conversation in a University of Nairobi studio room" },
      { src: "assets/img/events/csa-africa-uon/06.jpg", w: 1400, h: 788, alt: "CSA Africa alumni sharing a meal together after the engagement" },
    ],
  },
  {
    id: "sui-campus-hacks-chuka",
    kind: "Took part",
    title: "Sui Campus Hacks: Blockchain Workshop",
    role: "Participant, university blockchain community",
    location: "Chuka University, Chuka",
    date: "5–6 Dec 2025",
    datetime: "2025-12-05",
    summary: [
      "Sui Campus Hacks was a beginner-friendly, two-day workshop organised by Sui and ADAMUR at Chuka University. It introduced blockchain fundamentals, the Sui ecosystem and the Move programming language, with participants working towards a simple on-chain project.",
      "I took part as a member of the university blockchain community and helped spread the word beforehand, inviting others to join. The workshop brought together blockchain communities from several universities, including Blockchain – Web3 DeKUT and Meru University of Science and Technology.",
      "It was two days of hands-on learning, mentorship and networking with people building in Web3, and a reminder of how campus communities grow when they learn alongside each other.",
    ],
    skills: ["Blockchain fundamentals", "Community engagement", "Networking", "Collaboration", "Continuous learning"],
    cover: { src: "assets/img/events/sui-campus-hacks-chuka/cover.jpg", w: 760, h: 507 },
    media: [
      { src: "assets/img/events/sui-campus-hacks-chuka/02.jpg", w: 1400, h: 933, alt: "A participant asking a question with a microphone during the Sui workshop" },
      { src: "assets/img/events/sui-campus-hacks-chuka/01.jpg", w: 1400, h: 933, alt: "Workshop participants seated in a lecture theatre at Chuka University" },
      { src: "assets/img/events/sui-campus-hacks-chuka/03.jpg", w: 1400, h: 933, alt: "Members of the Sui Campus Hacks community in front of a Sui Kenya Community banner" },
      { src: "assets/img/events/sui-campus-hacks-chuka/04.jpg", w: 933, h: 1400, alt: "Three participants beside the Sui Kenya Community banner at Chuka University" },
    ],
  },
  {
    id: "hack-night-agritech",
    kind: "Facilitated",
    title: "Hack Night: AGRITECH Edition",
    role: "Technical Session Facilitator",
    location: "Innovation Center, Meru University of Science and Technology, Meru",
    date: "24 Oct 2025",
    datetime: "2025-10-24",
    summary: [
      "Hack Night, run by the Meru University Science Innovators Club, brought participants together to build practical technology for agriculture. I facilitated the Frontend and Smart Contract Integration Development session in the Blockchain track.",
      "My session covered integrating decentralised solutions using the Sui blockchain: connecting a frontend to smart contracts so that a blockchain idea becomes an application people can actually use. I then worked alongside participants as they explored blockchain applications and developed their AGRITECH ideas in teams.",
      "Facilitating meant turning technical concepts into steps participants could apply during the hack, and supporting other developers in a collaborative room focused on real-world problems.",
    ],
    skills: ["Technical facilitation", "Smart contract integration", "Frontend development", "Sui blockchain", "Mentorship"],
    cover: { src: "assets/img/events/hack-night-agritech/cover.jpg", w: 760, h: 507 },
    media: [
      { src: "assets/img/events/hack-night-agritech/01.jpg", w: 1368, h: 912, alt: "Facilitators at the screen guiding the Blockchain track session at Hack Night" },
      { src: "assets/img/events/hack-night-agritech/02.jpg", w: 1368, h: 912, alt: "Participants working on laptops while a facilitator explains a concept at the screen" },
      { src: "assets/img/events/hack-night-agritech/03.jpg", w: 1368, h: 912, alt: "A facilitator helping participants at their laptops during Hack Night" },
      { src: "assets/img/events/hack-night-agritech/04.jpg", w: 1368, h: 912, alt: "A facilitator reviewing code with participants at Hack Night: AGRITECH Edition" },
    ],
  },
  {
    id: "sui-nairobi",
    kind: "Pitched",
    title: "Sui Blockchain Event, Nairobi",
    role: "Participant and project pitch contributor",
    location: "Nairobi, Kenya",
    date: "17 May 2025",
    datetime: "2025-05-17",
    summary: [
      "Sui Foundation and Decentrix Africa brought developers and technology enthusiasts together in Nairobi to explore blockchain fundamentals: decentralisation, smart contracts and transparency.",
      "I took part in pitching our projects to the room, and joined conversations with developers, including fellow Meru University alumni, about real-world problems that Web3 technologies could help address.",
      "The event broadened my understanding of how blockchain is applied in practice and strengthened my interest in using decentralised technology to build meaningful solutions.",
    ],
    skills: ["Project pitching", "Technical communication", "Networking", "Collaboration", "Emerging technology"],
    cover: { src: "assets/img/events/sui-nairobi/cover.jpg", w: 760, h: 506 },
    media: [
      { src: "assets/img/events/sui-nairobi/01.jpg", w: 1400, h: 933, alt: "A participant pitching with a microphone in front of a Decentrix Africa banner" },
      { src: "assets/img/events/sui-nairobi/02.jpg", w: 1400, h: 933, alt: "A participant speaking with a microphone among the audience at the Sui event in Nairobi" },
      { src: "assets/img/events/sui-nairobi/03.jpg", w: 1400, h: 933, alt: "Participants seated in conversation during the Sui blockchain event" },
    ],
  },
];
