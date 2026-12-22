/* ===== Alpha Milo combined lore module V2 (Nova, Dec 22, 2026) ===== */
/*
 * Alpha Milo — combined mythology and werewolf lore v2, December 22, 2026
 * Standalone local answer engine. No extra network calls or dependencies.
 * Integrator MUST call the existing privacy/scope policyDecision before answer().
 * Public entries are paraphrases of literary and historical references, not private story notes.
 * This file can be loaded before the widget, or included in the widget source.
 * Use createAlphaMiloLore() (legacy createAlphaMiloMythology() alias included).
 * This provides both expansions in one file; do not load the old mythology script as well.
 * See integration notes for placement after existing privacy and safety checks.
 */
(function(root){
  'use strict';
  function createAlphaMiloLore(){
    var entries=[
  {
    "id": "net",
    "group": "net",
    "question": "Tell me about Venus, Ares, and the net.",
    "answer": "In the song of Demodocus in Homer's Odyssey, Book 8, Aphrodite and Ares have a secret affair. Helios discovers it and tells her husband Hephaestus, the smith of the gods. Hephaestus devises invisible, unbreakable bonds and catches them together, then calls the gods to see. Poseidon eventually guarantees compensation and they are released. An embarrassing affair, even by Olympian standards. Bridgit adapts myth in Even Gods Fall; her plot and the ancient tale are not interchangeable.",
    "aliases": [
      "Tell me about Venus and Ares and the net",
      "Tell me about Ares and Aphrodite and the net",
      "What is the story of Venus Mars and the net",
      "What is the story of Ares Aphrodite and Hephaestus",
      "Tell me the story of the net",
      "Venus and Ares and the net",
      "Ares Aphrodite net",
      "Mars and Venus caught in a net",
      "What happened with the net",
      "What is the net myth",
      "Tell me about the affair of Ares and Aphrodite",
      "Tell me about Venus Aphrodite Ares Mars and the net",
      "The story of Venus Ares and the net",
      "What happened between Venus and Ares with the net"
    ],
    "next": [
      "net_tip",
      "net_trap",
      "net_release"
    ]
  },
  {
    "id": "net_setup",
    "group": "net",
    "question": "Why were Ares and Aphrodite caught together?",
    "answer": "In Homer's account, Aphrodite is married to Hephaestus, and Ares secretly courts her. Hephaestus complains about being dishonored and contrasts himself with his handsome rival. Other myths give the gods different marriages or relationships; I wouldn't claim that every ancient author told the same story.",
    "aliases": [
      "Why did Venus have an affair with Ares",
      "Why did Aphrodite have an affair",
      "Who was Aphrodite married to",
      "Who was Venus married to in the net story",
      "Who was Hephaestus married to"
    ],
    "next": [
      "net_tip",
      "net_trap"
    ]
  },
  {
    "id": "net_tip",
    "group": "net",
    "question": "Who told Hephaestus about the affair?",
    "answer": "Helios, the sun god, witnesses the lovers in Homer's Odyssey. He informs Hephaestus and later alerts him when they return. Ovid's Roman retelling likewise identifies the Sun. Apollo is associated with the sun in later traditions, but Homer names Helios.",
    "aliases": [
      "Who saw Venus and Ares together",
      "Who told Vulcan",
      "Who betrayed Aphrodite and Ares",
      "Was it Helios or Apollo",
      "Was it Apollo who told Hephaestus",
      "Who tipped off Hephaestus",
      "Who discovered the affair"
    ],
    "next": [
      "net_trap",
      "net_release"
    ]
  },
  {
    "id": "net_trap",
    "group": "net",
    "question": "How did Hephaestus make the net?",
    "answer": "Homer describes bonds so finely worked that even immortals could not see them, yet they could not break free. Hephaestus places them around the marriage bed and pretends to travel to Lemnos. Ovid describes delicate metal chains in his Roman retelling. A very ingenious smith — although I would advise a less theatrical approach to domestic disagreements.",
    "aliases": [
      "How did Vulcan catch Venus and Mars",
      "How did Hephaestus catch the lovers",
      "What was the net made of",
      "What was the trap",
      "Why couldn't they escape",
      "How did the net work"
    ],
    "next": [
      "net_humiliation",
      "net_release"
    ]
  },
  {
    "id": "net_humiliation",
    "group": "net",
    "question": "What happened when the gods saw them?",
    "answer": "The male gods assemble and laugh at the extraordinary predicament. Homer specifically says the goddesses stay away out of modesty. Apollo and Hermes exchange jokes, but Poseidon takes the matter seriously enough to negotiate their release. I should think both lovers wished the audience had been smaller.",
    "aliases": [
      "Who laughed at Ares and Venus",
      "Who witnessed the lovers in the net",
      "Why did the gods laugh",
      "Did the goddesses watch",
      "Who came to see the net"
    ],
    "next": [
      "net_release",
      "net_after"
    ]
  },
  {
    "id": "net_release",
    "group": "net",
    "question": "Who freed Ares and Aphrodite from the net?",
    "answer": "Poseidon intervenes. He promises that Ares will make the proper payment and offers to stand behind that promise if necessary. Hephaestus then loosens the bonds. Homer does not follow the payment to its conclusion, so I won't say it was definitely paid.",
    "aliases": [
      "How did the lovers escape",
      "What did Poseidon do",
      "Who paid the fine",
      "Did Ares pay a fine",
      "How were Venus and Mars released",
      "What did Hephaestus demand",
      "What was the ransom"
    ],
    "next": [
      "net_after",
      "net_humiliation"
    ]
  },
  {
    "id": "net_after",
    "group": "net",
    "question": "What happened after Ares and Aphrodite were freed?",
    "answer": "In Homer's telling, Ares leaves for Thrace and Aphrodite goes to Paphos on Cyprus. The song does not narrate their entire later relationship. Other traditions make them parents of Phobos, Deimos and Harmonia. That's why I keep the story of the net separate from the other family legends.",
    "aliases": [
      "Where did Venus go after the net",
      "Where did Ares go after the net",
      "Where did the lovers go",
      "Did they stay together after the trap",
      "What happened after the net",
      "What happened after they were released"
    ],
    "next": [
      "twins",
      "harmonia"
    ]
  },
  {
    "id": "net_roman",
    "group": "net",
    "question": "How did Ovid tell the story of Venus and Mars?",
    "answer": "In Metamorphoses, Book 4, Ovid retells the Sun's discovery of Mars and Venus and Vulcan's almost invisible metal trap. The gods see the pair caught together and the episode provokes laughter. It is a Roman literary version rather than a transcript of Homer. In Bridgit's fiction, Ares and Mars are distinct characters.",
    "aliases": [
      "Tell me the Roman version of the net",
      "What did Ovid say about the net",
      "Is the story in Metamorphoses",
      "How is the Roman net myth different"
    ],
    "next": [
      "net",
      "ares_mars"
    ]
  },
  {
    "id": "net_art",
    "group": "net",
    "question": "What paintings show Venus and Mars?",
    "answer": "Botticelli's Venus and Mars shows Venus awake and Mars asleep while little satyrs play around them. The National Gallery suggests it may have been made to celebrate a marriage. It evokes the lovers and their contrasting powers, but it does not depict Hephaestus's net. Joachim Wtewael actually depicted the discovery in Mars and Venus Surprised by Vulcan, unlike Botticelli. Roman artists and later European painters adapted the couple in distinct ways.",
    "aliases": [
      "What about Botticelli Venus and Mars",
      "Did Botticelli paint the net",
      "Why is Mars asleep in Botticelli",
      "What does Venus and Mars painting mean",
      "Tell me about Wtewaels Mars and Venus",
      "Who painted Mars and Venus Surprised by Vulcan"
    ],
    "next": [
      "roman_art",
      "love_war"
    ]
  },
  {
    "id": "love_war",
    "group": "love",
    "question": "Why are love and war paired in mythology?",
    "answer": "One way to interpret the pairing is as a tension between attraction, conflict, creation and destruction. Hesiod names Harmonia among Ares and Aphrodite's children, which makes harmony an especially compelling literary theme. But the Greeks did not all adopt one philosophical explanation of their affair. Bridgit explores the relationship between love and war in her own fictional world.",
    "aliases": [
      "What do Venus and Ares symbolize",
      "Why are Aphrodite and Ares a couple",
      "What is the symbolism of Venus and Mars",
      "What does love and war represent",
      "Why do love and war go together",
      "Tell me about the balance of love and war"
    ],
    "next": [
      "harmonia",
      "empedocles",
      "roman_ancestry"
    ]
  },
  {
    "id": "empedocles",
    "group": "love",
    "question": "What did Empedocles mean by Love and Strife?",
    "answer": "The early Greek philosopher Empedocles described earth, water, air and fire acted on by Love and Strife. Love draws different elements together; Strife separates them. He sometimes describes Love as Aphrodite. Calling Strife literally Ares is an interpretive analogy, not an established equivalence in his surviving fragments. It's a fascinating way of thinking about opposites.",
    "aliases": [
      "Who was Empedocles",
      "Tell me about cosmic love and strife",
      "What are Philia and Neikos",
      "Did Empedocles equate Ares with Strife",
      "What are the four roots of Empedocles"
    ],
    "next": [
      "love_war",
      "duality"
    ]
  },
  {
    "id": "harmonia",
    "group": "love",
    "question": "Who is Harmonia?",
    "answer": "Hesiod names Harmonia as the daughter of Ares and Aphrodite and the wife of Cadmus, the legendary founder of Thebes. Her name evokes concord or harmony. Readers often interpret her parentage as an image of unity between contrasting powers — love and war. That is a meaningful symbolic reading, not a single official explanation required by every myth.",
    "aliases": [
      "Who is the goddess of harmony",
      "Is Harmonia the daughter of Ares and Aphrodite",
      "Who married Harmonia",
      "Who is the sister of Phobos and Deimos",
      "Why is Harmonia important"
    ],
    "next": [
      "twins",
      "love_war"
    ]
  },
  {
    "id": "aphrodite_areia",
    "group": "love",
    "question": "Was Aphrodite ever a warrior goddess?",
    "answer": "Yes, ancient Greek traditions were more varied than the simple label goddess of love suggests. Pausanias records a shrine of Aphrodite Areia in Sparta and an armed image of Aphrodite Urania on Cythera. They show that love, protection and warfare could overlap in local portrayals. Different titles and regions should not be treated as identical.",
    "aliases": [
      "Who is Aphrodite Areia",
      "What is Warlike Aphrodite",
      "Was Venus a goddess of war",
      "Was Aphrodite depicted in armor",
      "What is Aphrodite of Sparta",
      "Did Aphrodite carry weapons"
    ],
    "next": [
      "venus_victrix",
      "athena_ares"
    ]
  },
  {
    "id": "roman_ancestry",
    "group": "rome",
    "question": "Why were Venus and Mars important to Rome?",
    "answer": "Roman foundation traditions connect Mars with Romulus and Remus, whose mother was Rhea Silvia, and Venus with Aeneas, whose father was Anchises. Later Roman genealogies connect these traditions, while the Julian family claimed descent from Aeneas's son Iulus. These are founding legends and claims of ancestry, not evidence of literal supernatural descent.",
    "aliases": [
      "How were Venus and Mars connected to Rome",
      "Are Mars and Venus the parents of Rome",
      "What are the Roman roots of love and war",
      "Did Romans descend from Mars and Venus",
      "Why did Romans honor Mars and Venus",
      "Were Romans children of love and war"
    ],
    "next": [
      "romulus",
      "aeneas",
      "roman_art"
    ]
  },
  {
    "id": "romulus",
    "group": "rome",
    "question": "Who were Romulus and Remus?",
    "answer": "In Roman tradition, the twins Romulus and Remus are sons of Mars and Rhea Silvia. They survive abandonment, are nursed by a she-wolf, and grow up to become central figures in Rome's foundation story. Romulus is traditionally the founder of Rome. It is a Roman legend; it is not the genealogy of Bridgit's distinct Ares.",
    "aliases": [
      "Who was Mars father of",
      "Was Mars the father of Romulus and Remus",
      "Who was Rhea Silvia",
      "How did Mars father Rome",
      "Did Ares have Romulus and Remus"
    ],
    "next": [
      "aeneas",
      "roman_ancestry"
    ]
  },
  {
    "id": "aeneas",
    "group": "rome",
    "question": "Who was Aeneas?",
    "answer": "Aeneas is the Trojan hero, son of Venus and Anchises in Roman tradition. Virgil's Aeneid follows his escape from Troy and journey to Italy. His descendants are connected to Rome's later foundation, and the Julian family claimed descent through his son Iulus. The stories helped express Rome's legendary origins and political identity.",
    "aliases": [
      "Was Aeneas the son of Venus",
      "Who were Aeneas parents",
      "What is the Aeneid",
      "How is Venus related to Julius Caesar",
      "Who is Iulus",
      "Was Venus the ancestor of Augustus"
    ],
    "next": [
      "roman_ancestry",
      "venus_victrix"
    ]
  },
  {
    "id": "mars_ares",
    "group": "rome",
    "question": "How did the Romans view Mars differently from Ares?",
    "answer": "Mars was an important Roman deity associated with warfare, protection and the city's legendary ancestry; Ares in Greek literature is often shown as violent and impetuous. Neither tradition is uniform: Greek Ares also had protective associations, and Roman Mars was still a god of war. Conventional mythology compares them, but Bridgit makes them separate characters.",
    "aliases": [
      "What is the difference between the Greek Ares and Roman Mars",
      "Was Mars more respected than Ares",
      "Why was Mars important in Rome",
      "Was Ares just destructive",
      "Did Mars protect Rome",
      "How did Mars represent civic duty"
    ],
    "next": [
      "ares_mars",
      "roman_ancestry"
    ]
  },
  {
    "id": "venus_victrix",
    "group": "rome",
    "question": "What does Venus Victrix mean?",
    "answer": "Venus Victrix means victorious Venus, an aspect linked with Roman military success. Venus Genetrix stresses ancestry and motherhood. Roman leaders used divine imagery to express legitimacy, prosperity and victory. Linking war and peace is a useful reading of that imagery, but it is not a universal meaning of every Venus-and-Mars story or the sole explanation of the Pax Romana.",
    "aliases": [
      "Who was Venus Victrix",
      "Who was Venus Genetrix",
      "What was victorious Venus",
      "How was Venus linked to Roman victory",
      "What is Pax Romana",
      "How did love and war symbolize Roman peace"
    ],
    "next": [
      "roman_ancestry",
      "roman_art"
    ]
  },
  {
    "id": "roman_art",
    "group": "rome",
    "question": "Why did Roman couples have portraits as Mars and Venus?",
    "answer": "Some Roman patrons commissioned portraits using the idealized bodies of Mars and Venus with individualized faces. Surviving second-century groups, including one in the Louvre, demonstrate that the tradition could commemorate marriage and affection. It is a striking reinterpretation of a couple also famous for a scandal in Greek poetry. A much better anniversary present than an invisible net, in my opinion.",
    "aliases": [
      "Tell me about the Roman Mars and Venus statues",
      "Why were Roman couples depicted as gods",
      "Did Roman portraits symbolize marriage",
      "What do the Roman statues of Mars and Venus mean"
    ],
    "next": [
      "net_art",
      "love_war"
    ]
  },
  {
    "id": "typhon",
    "group": "typhon",
    "question": "Who was Typhon?",
    "answer": "Typhon, also called Typhoeus, is the monstrous adversary of Zeus. In Hesiod he is Gaia's youngest child by Tartarus after the defeat of the Titans, and has many serpent heads. Hesiod presents Zeus defeating him decisively, while the later Library attributed to Apollodorus gives Zeus a temporary defeat before his final victory. It is a struggle for divine sovereignty, not the same as the Titanomachy.",
    "aliases": [
      "Tell me about Typhon",
      "Tell me more about Typhons war with Zeus",
      "Tell me about Typhon's war with Zeus",
      "What is the Typhonomachy",
      "Who is Typhoeus",
      "What was the war between Zeus and Typhon",
      "What was Zeus's greatest monster",
      "Tell me about the battle of Zeus and Typhon",
      "Tell me more about Typhon and Zeus",
      "Who is Typhon",
      "Typhon",
      "Typhonomachy",
      "Typhons war with Zeus"
    ],
    "next": [
      "typhon_origin",
      "typhon_hesiod",
      "typhon_apollodorus"
    ]
  },
  {
    "id": "typhon_origin",
    "group": "typhon",
    "question": "Who were Typhon's parents?",
    "answer": "In Hesiod and Apollodorus, Gaia, the personified Earth, and Tartarus, the abyss, are Typhon's parents. Hesiod places his birth after the Titans are overthrown; Apollodorus places it after the defeat of the Giants and describes Gaia's anger. There are other ancient origin traditions, so the sequence varies with the source.",
    "aliases": [
      "Why did Gaia create Typhon",
      "Who was Typhons mother",
      "Who was Typhons father",
      "Why did Typhon attack Zeus",
      "Was Typhon born from Tartarus",
      "Why was Typhon born"
    ],
    "next": [
      "typhon_appearance",
      "typhon_hesiod"
    ]
  },
  {
    "id": "typhon_appearance",
    "group": "typhon",
    "question": "What did Typhon look like?",
    "answer": "Hesiod describes a monster with a hundred serpentine heads, fiery eyes and a terrifying range of voices. Apollodorus gives him an enormous winged body, human-shaped upper body and vast serpent coils instead of ordinary legs. These are different descriptions, rather than one fixed anatomical portrait.",
    "aliases": [
      "How big was Typhon",
      "How many heads did Typhon have",
      "Was Typhon a dragon",
      "What were Typhon's powers",
      "Did Typhon have snakes for legs"
    ],
    "next": [
      "typhon_hesiod",
      "typhon_apollodorus"
    ]
  },
  {
    "id": "typhon_hesiod",
    "group": "typhon",
    "question": "How did Zeus defeat Typhon in Hesiod?",
    "answer": "In the Theogony, their clash shakes the cosmos. Zeus confronts Typhon with thunder and lightning, overcomes the monster, and casts him into Tartarus. Hesiod attributes destructive storm winds to Typhon. He does not describe Zeus losing his tendons or being rescued; those belong to other versions.",
    "aliases": [
      "What does Hesiod say about Typhon",
      "Tell me the Theogony version",
      "How did Zeus win in the Theogony",
      "Did Zeus defeat Typhon immediately"
    ],
    "next": [
      "typhon_apollodorus",
      "typhon_end"
    ]
  },
  {
    "id": "typhon_apollodorus",
    "group": "typhon",
    "question": "What happens in Apollodorus's version of Typhon's war?",
    "answer": "The Library, traditionally attributed to Apollodorus, tells a longer tale. The frightened gods flee, Zeus fights Typhon, and the monster temporarily overpowers him, removing the sinews from his hands and feet and imprisoning him in a cave. Hermes and Aegipan restore his strength, and Zeus goes on to defeat Typhon. A little assistance can make a rather significant difference, even to the king of the gods.",
    "aliases": [
      "Tell me the Apollodorus version",
      "Tell me the longer Typhon battle",
      "How did Typhon defeat Zeus",
      "Did Typhon capture Zeus",
      "Did Zeus ever lose to Typhon",
      "Did Typhon beat Zeus",
      "What happened to Zeus's tendons"
    ],
    "next": [
      "typhon_flee",
      "typhon_rescue",
      "typhon_end"
    ]
  },
  {
    "id": "typhon_flee",
    "group": "typhon",
    "question": "Why did the gods flee to Egypt during Typhon's attack?",
    "answer": "Apollodorus says the gods flee to Egypt and take animal shapes as Typhon pursues them. In Ovid's Metamorphoses, Book 5, a singer describes Apollo as a crow, Diana as a cat and Venus as a fish. Ancient Greek and Roman writers sometimes used the story to explain Egyptian divine images, but it is a Greek literary explanation, not the original account of Egyptian religion. Other versions describe the gods' flight and transformations differently.",
    "aliases": [
      "Did the Olympians turn into animals",
      "Why did the gods become animals",
      "Did the Greek gods flee Typhon",
      "Which gods fled to Egypt",
      "Did Zeus stand alone against Typhon"
    ],
    "next": [
      "typhon_apollodorus",
      "typhon_rescue"
    ]
  },
  {
    "id": "typhon_rescue",
    "group": "typhon",
    "question": "Who rescued Zeus from Typhon?",
    "answer": "In Apollodorus, Typhon keeps the incapacitated Zeus in the Corycian cave in Cilicia and hides his sinews under the guard of Delphyne, a female dragon. Hermes and Aegipan recover the sinews and restore them to Zeus. Nonnus's later poem gives Cadmus a different rescue role.",
    "aliases": [
      "Who restored Zeus's tendons",
      "How did Zeus regain his strength",
      "Who saved Zeus",
      "What did Hermes and Aegipan do",
      "Who was Delphyne",
      "Where did Typhon imprison Zeus",
      "Who rescued Zeus"
    ],
    "next": [
      "typhon_end",
      "typhon_nonnus"
    ]
  },
  {
    "id": "typhon_end",
    "group": "typhon",
    "question": "How did Zeus finally defeat Typhon?",
    "answer": "In Apollodorus, the restored Zeus pursues Typhon to Nysa, where the Fates deceive him with fruit. The struggle continues at Mount Haemus in Thrace before Zeus finally casts Mount Etna upon him in Sicily. Hesiod instead describes Typhon being cast into Tartarus. The Etna story connects the monster's confinement with the volcano and its fires. Those endings belong to separate ancient retellings.",
    "aliases": [
      "What happened to Typhon in the end",
      "How did Zeus win the final battle",
      "Was Typhon buried under Mount Etna",
      "Where was Typhon imprisoned",
      "Did Zeus throw a mountain on Typhon",
      "Did the Fates trick Typhon"
    ],
    "next": [
      "typhon_storms",
      "typhon_children"
    ]
  },
  {
    "id": "typhon_storms",
    "group": "typhon",
    "question": "What causes storms and volcanoes in the Typhon myth?",
    "answer": "Hesiod links Typhon to dangerous storm winds; the tradition placing him beneath Etna connects him with volcanic fire. The modern word typhoon has a complicated linguistic history involving Greek, Arabic and South or East Asian forms, rather than a simple and certain derivation from the monster's name alone. Myth gives the forces of nature a memorable personality.",
    "aliases": [
      "Why is Typhon linked to Mount Etna",
      "Is Typhon the origin of typhoons",
      "Where does the word typhoon come from",
      "Is Typhon still trapped under Etna",
      "Did Typhon cause earthquakes"
    ],
    "next": [
      "typhon_end",
      "typhon_children"
    ]
  },
  {
    "id": "typhon_children",
    "group": "typhon",
    "question": "Who were Typhon and Echidna's children?",
    "answer": "Echidna is a female monster associated with a serpentine lower body. In Hesiod's account she and Typhon are linked to the monstrous family including Orthus, Cerberus and the Hydra, and the genealogy goes on to the Chimera. The Nemean Lion and Sphinx have a different parentage or an ambiguous maternal reference in that passage. Other writers vary the family tree.",
    "aliases": [
      "Who is Echidna",
      "Who are the children of Typhon",
      "Why is Typhon called the father of monsters",
      "Did Typhon father Cerberus and Hydra",
      "Was the Nemean Lion Typhons child"
    ],
    "next": [
      "typhon_origin",
      "typhon_storms"
    ]
  },
  {
    "id": "typhon_nonnus",
    "group": "typhon",
    "question": "Did Phobos and Deimos fight Typhon?",
    "answer": "Yes, in the late ancient epic Dionysiaca by Nonnus, Zeus enlists his grandsons Phobos and Deimos and equips them with his storm powers to trouble Typhon. That episode belongs to Nonnus, not to Hesiod's earlier version. A family of war gods can be remarkably useful when Olympus is in trouble.",
    "aliases": [
      "Did Zeus use Phobos and Deimos against Typhon",
      "How did the twins help against Typhon",
      "What did Phobos and Deimos do in the Typhonomachy",
      "What is Nonnus's version of the Typhon battle"
    ],
    "next": [
      "twins",
      "twins_roles",
      "nonnus"
    ]
  },
  {
    "id": "nonnus",
    "group": "typhon",
    "question": "Who was Nonnus?",
    "answer": "Nonnus of Panopolis was a late ancient Greek-language poet. His Dionysiaca is a long epic about Dionysus, with an expansive version of the battle between Zeus and Typhon. It preserves creative variations distinct from archaic sources such as Hesiod. Ancient mythology has many tellers, not one master document.",
    "aliases": [
      "What is the Dionysiaca",
      "Who wrote the Dionysiaca",
      "Why does Nonnus have a different myth"
    ],
    "next": [
      "typhon_nonnus",
      "typhon_hesiod"
    ]
  },
  {
    "id": "twins",
    "group": "twins",
    "question": "Who are Phobos and Deimos?",
    "answer": "Hesiod names Phobos, Deimos and Harmonia as children of Ares and Aphrodite. Phobos and Deimos embody fear, panic, flight and dread associated with battle. They are closely associated companions of Ares. Bridgit portrays the twins as the children of Ares and Venus in Blood Lines; I can discuss the ancient legends without spoiling the novel.",
    "aliases": [
      "Tell me about Phobus and Demos",
      "Tell me about Phobos and Deimos",
      "Who are Phobus and Demos",
      "Tell me about the twins of Ares and Venus",
      "Who are Ares's sons",
      "Who are the sons of Ares and Aphrodite",
      "Who are the twins of Ares and Venus",
      "Who are the twins in Blood Lines",
      "Tell me about Phobus and Deimos",
      "Tell me about Phobos and Demos",
      "Phobos and Deimos",
      "Phobus and Demos",
      "Phobos and Demos"
    ],
    "next": [
      "twins_difference",
      "twins_roles",
      "twins_bloodlines"
    ]
  },
  {
    "id": "twins_difference",
    "group": "twins",
    "question": "What is the difference between Phobos and Deimos?",
    "answer": "Phobos is often rendered as fear, panic or rout, while Deimos is translated as dread or terror. Their meanings overlap, so the distinction between sudden panic and a slower, paralyzing dread is a helpful interpretive shorthand rather than a rigid rule of every ancient text. Phobos also gives us the familiar root of phobia.",
    "aliases": [
      "Which twin is fear and which is terror",
      "What does Phobos mean",
      "What does Deimos mean",
      "Which is panic and which is dread",
      "What is the meaning of Phobus and Demos",
      "What powers do Phobos and Deimos have"
    ],
    "next": [
      "twins_roles",
      "twins_moons"
    ]
  },
  {
    "id": "twins_roles",
    "group": "twins",
    "question": "What did Phobos and Deimos do in battle?",
    "answer": "Ancient poetry describes Phobos and Deimos as fearsome companions of Ares, heightening the terror of battle. In the Iliad they are associated with his horses and the tumult of combat; in Nonnus they have further roles as charioteers and attendants. In Iliad Book 5, Ares returns to Olympus after being wounded and is healed by Paeon; Homer does not credit the twins with rescuing him there. Their personifications overlap.",
    "aliases": [
      "Did the twins drive Ares's chariot",
      "What was the role of the twins",
      "Were Phobos and Deimos gods of war",
      "Did Phobos and Deimos accompany Ares",
      "Were they charioteers of Ares",
      "What was their battlefield role"
    ],
    "next": [
      "twins_icons",
      "typhon_nonnus"
    ]
  },
  {
    "id": "twins_icons",
    "group": "twins",
    "question": "How were Phobos and Deimos depicted?",
    "answer": "Ancient literature describes fearful figures and devices on warriors' shields, and Phobos had a shrine in Sparta. Plutarch reports Alexander making a sacrifice to Phobos before a major battle. These are historical reports about ancient imagery and practices, not advice for present-day worship.",
    "aliases": [
      "Was Phobos a lion headed god",
      "Did Spartan warriors honor Phobos",
      "Were they shown on shields",
      "Did Alexander honor Phobos",
      "What were their symbols",
      "Why was Phobos associated with shields"
    ],
    "next": [
      "twins_roles",
      "twins_roman"
    ]
  },
  {
    "id": "twins_roman",
    "group": "twins",
    "question": "What were the Roman names of Phobos and Deimos?",
    "answer": "Latin authors and translations associate these personifications with such terms as Pavor, Metus, Terror and Formido — words for different aspects of fear. Exact pairings vary by writer or translator. There is no need to force every Greek figure into a single fixed Roman name.",
    "aliases": [
      "What are Phobos and Deimos called in Roman mythology",
      "What are Pavor and Metus",
      "Were Phobos and Deimos called Terror and Formido",
      "What is their Latin equivalent"
    ],
    "next": [
      "twins_difference",
      "twins_moons"
    ]
  },
  {
    "id": "twins_moons",
    "group": "twins",
    "question": "Why are the moons of Mars named Phobos and Deimos?",
    "answer": "Astronomer Asaph Hall discovered both Martian moons in August 1877. They are named after the mythological sons of Ares, commonly compared to Roman Mars. Phobos is the larger and nearer moon; Deimos is smaller and farther away. Even in astronomy, the twins keep their father company, as it were.",
    "aliases": [
      "Who discovered Phobos and Deimos",
      "Are there moons named after the twins",
      "Which moon of Mars is larger",
      "Which moon is closer to Mars",
      "When were the moons of Mars discovered",
      "What are the two moons of Mars"
    ],
    "next": [
      "twins",
      "twins_difference"
    ]
  },
  {
    "id": "twins_bloodlines",
    "group": "twins",
    "question": "Are Phobos and Deimos the twins in Blood Lines?",
    "answer": "In Bridgit's Blood Lines, Venus and Ares are the parents of Phobos and Deimos. The book blends mythology with dark family comedy on Olympus. Having fourteen children myself, I appreciate the rather unique demands of divine parenthood. I won't reveal the twins' story surprises. Explore the book at https://bridgitmckinney.github.io/books.html#blood-lines.",
    "aliases": [
      "Tell me about Phobos and Deimos in Blood Lines",
      "What are the twins like in Bridgit's books",
      "Tell me about Ares and Venus children in Blood Lines",
      "Are the twins Ares and Venus's sons in the book",
      "Who are the twins in Bridgit's mythology"
    ],
    "next": [
      "twins",
      "ares_mars"
    ]
  },
  {
    "id": "eros_family",
    "group": "love",
    "question": "Is Eros the son of Ares and Aphrodite?",
    "answer": "Ancient accounts differ. Hesiod presents primordial Eros near the beginning of the cosmos and separately identifies Phobos, Deimos and Harmonia as the children of Ares and Aphrodite. Other traditions do make the younger Eros a child of Aphrodite, sometimes by Ares, or give him different parents and identify him with the winged love god. In Bridgit's Pale Strand, Eros is primordial, not Venus's son; the Ares–Venus series uses Cupid.",
    "aliases": [
      "Who are Eros's parents",
      "Is Cupid the son of Venus and Ares",
      "Was Eros born from Ares and Aphrodite",
      "Is Eros the brother of Phobos and Deimos",
      "Is Cupid and Eros the same in Bridgit's books",
      "Was Eros a primordial deity"
    ],
    "next": [
      "harmonia",
      "twins"
    ]
  },
  {
    "id": "ares_mars",
    "group": "rome",
    "question": "Are Ares and Mars the same god?",
    "answer": "In conventional Greek and Roman comparisons, Ares is the counterpart of Mars, but their traditions differ. In Bridgit's Ares–Venus fiction, Ares and Mars are separate characters. I will not merge them or assume the plot follows every classical myth. Read Even Gods Fall and Blood Lines for her interpretation.",
    "aliases": [
      "Is Ares the same as Mars",
      "Are Mars and Ares separate in Bridgit's books",
      "Are Mars and Ares different people",
      "Is Mars the Roman name for Ares",
      "Are Venus and Mars together in Even Gods Fall",
      "What is Bridgit's version of Ares and Mars"
    ],
    "next": [
      "mars_ares",
      "net"
    ]
  },
  {
    "id": "duality",
    "group": "duality",
    "question": "What are mythological dualities?",
    "answer": "Literature and philosophy often use contrasts — light and darkness, love and conflict, heaven and earth, form and ecstasy — to explore the way a world comes into being or holds together. These themes differ by author and tradition. We can compare them as literary patterns without claiming that every culture teaches a single shared doctrine.",
    "aliases": [
      "Tell me about cosmic dualities",
      "What are mythological opposing forces",
      "What is the balance of order and chaos in myths",
      "What are Greco Roman philosophical pairings",
      "What are examples of mythological opposites"
    ],
    "next": [
      "apollonian",
      "gaia_ouranos",
      "light_dark"
    ]
  },
  {
    "id": "apollonian",
    "group": "duality",
    "question": "What are the Apollonian and Dionysian?",
    "answer": "In The Birth of Tragedy, the nineteenth-century philosopher Nietzsche uses Apollo and Dionysus to describe contrasting artistic impulses: formed images and individuation on one side, ecstatic expression and collective experience on the other. He sees Greek tragedy as combining the two. This is Nietzsche's interpretation of classical material, not an ancient universal doctrine.",
    "aliases": [
      "Tell me about Apollo and Dionysus",
      "What does Apollo versus Dionysus mean",
      "What is the balance between reason and ecstasy",
      "What did Nietzsche say about Apollo and Dionysus",
      "What is Apollonian and Dionysian duality"
    ],
    "next": [
      "duality",
      "athena_ares"
    ]
  },
  {
    "id": "gaia_ouranos",
    "group": "duality",
    "question": "Who were Gaia and Ouranos?",
    "answer": "In Hesiod, Gaia personifies Earth and brings forth starry Ouranos, the Sky. Their union produces the Titans and other offspring; the conflict between them ends with Cronus overthrowing his father. Later readers can interpret the separation as making space for cosmic order, but the narrative is a myth of divine succession.",
    "aliases": [
      "Tell me about Uranus and Gaia",
      "What do sky and earth symbolize",
      "How were Heaven and Earth separated",
      "Who separated Gaia and Uranus",
      "What is the duality of Ouranos and Gaia",
      "Who is Uranus in mythology"
    ],
    "next": [
      "light_dark",
      "typhon_origin"
    ]
  },
  {
    "id": "light_dark",
    "group": "duality",
    "question": "Who are Erebus, Nyx, Aether and Hemera?",
    "answer": "In Hesiod's account, Erebus, personified darkness, and Nyx, Night, arise from Chaos. Nyx and Erebus then become parents of Aether, the bright upper air, and Hemera, Day. That genealogy makes a striking image of brightness emerging from darkness, without turning one pair into pure good and the other into pure evil.",
    "aliases": [
      "Tell me about Erebus and Nyx",
      "Who are Aether and Hemera",
      "Who are the parents of Day and Light",
      "What is the myth of light versus darkness",
      "Who was the goddess of night",
      "Who is Nyx",
      "Who is Erebus"
    ],
    "next": [
      "gaia_ouranos",
      "duality"
    ]
  },
  {
    "id": "athena_ares",
    "group": "duality",
    "question": "What is the difference between Athena and Ares?",
    "answer": "Athena is often associated with strategic judgment, crafts and protection of cities, while Ares frequently embodies the fury of battle. Homer's Iliad places them in conflict, with Athena helping oppose Ares. This is a useful contrast in literature, but neither god can be reduced to only one trait or role.",
    "aliases": [
      "Tell me about Athena and Ares",
      "What is wisdom versus war",
      "Athena versus Ares",
      "Who represents strategic warfare",
      "Why do Athena and Ares differ",
      "How do Athena and Ares represent war"
    ],
    "next": [
      "aphrodite_areia",
      "duality"
    ]
  },
  {
    "id": "janus",
    "group": "duality",
    "question": "Who is Janus?",
    "answer": "Janus is a Roman god associated with gates, doorways, transitions and beginnings. His two-faced image lends itself to the idea of looking in opposite directions, toward what is behind and what lies ahead. The month of January is named for him. He is distinctly Roman, not simply a Greek god renamed.",
    "aliases": [
      "What is the symbolism of Janus",
      "What is the two faced Roman god",
      "Who is the Roman god of beginnings and endings",
      "What does Janus represent"
    ],
    "next": [
      "duality",
      "roman_ancestry"
    ]
  },
  {
    "id": "horus_seth",
    "group": "duality",
    "question": "What do Horus and Seth represent in Egyptian mythology?",
    "answer": "The Egyptian stories of Horus and Seth describe struggles around kingship and rightful succession after Osiris. Isis supports Horus. Their conflict can be read alongside Egyptian concepts of maat, right order, and its disruption, but Seth also has protective roles in other accounts. That is a historical literary comparison, not the same story as Zeus and Typhon.",
    "aliases": [
      "Tell me about Horus and Seth",
      "What is the story of Horus versus Seth",
      "What do Isis and Seth represent",
      "What are Maat and Isfet",
      "What is the Egyptian myth of order and disorder"
    ],
    "next": [
      "duality",
      "typhon"
    ]
  },
  {
    "id": "persian_duality",
    "group": "duality",
    "question": "What do Ahura Mazda and Angra Mainyu represent?",
    "answer": "In the historical Zoroastrian tradition, Ahura Mazda is associated with wisdom and truth, while Angra Mainyu is associated with destructive opposition. Interpretations vary across texts and periods. Zoroastrianism remains a living faith, so I treat this only as a respectful historical comparison, not as fictional canon or advice about anyone's beliefs.",
    "aliases": [
      "Tell me about Ahura Mazda and Angra Mainyu",
      "What is the ancient Persian contrast of truth and deceit",
      "Who are Ahura Mazda and Angra Mainyu",
      "What is the Persian literary duality"
    ],
    "next": [
      "duality"
    ]
  },
  {
    "id": "shiva_shakti",
    "group": "duality",
    "question": "What do Shiva and Shakti represent?",
    "answer": "In certain South Asian philosophical and theological traditions, Shiva and Shakti can be understood as consciousness and creative divine power. Classical Samkhya distinguishes purusha, consciousness, and prakriti, nature; their exact relationship to Shiva and Shakti depends on the school. These are living traditions, and not equivalents of Ares and Aphrodite or part of Bridgit's canon.",
    "aliases": [
      "Tell me about Shiva and Shakti",
      "What is the symbolism of Shiva and Shakti",
      "What is the comparison of consciousness and energy",
      "What are Purusha and Prakriti"
    ],
    "next": [
      "duality"
    ]
  },
  {
    "id": "boss",
    "group": "goddess",
    "question": "Who is the Moon Goddess?",
    "answer": "In Bridgit's werewolf world, the Moon Goddess gives the gift of the mate bond. She does not create werewolves. Other paranormal authors sometimes write a creator deity, but our rules are distinct. I assist the Goddess, which explains why an Alpha can be this busy.",
    "aliases": [
      "Tell me about the Moon Goddess.",
      "What does the Moon Goddess do?",
      "Who is the Moon Goddess in Bridgits books",
      "Tell me about the Moon Goddess in werewolf romance"
    ],
    "next": [
      "goddess_name",
      "mate_bond"
    ]
  },
  {
    "id": "goddess_name",
    "group": "goddess",
    "question": "What is the Moon Goddess's name?",
    "answer": "I call her the Moon Goddess. In the Pale Strand series she is specifically named Artemis. I don't apply that name to every other series or assume she is Selene from traditional mythology.",
    "aliases": [
      "Is the Moon Goddess Selene?"
    ],
    "next": [
      "artemis",
      "selene"
    ]
  },
  {
    "id": "goddess_creation",
    "group": "goddess",
    "question": "Did the Moon Goddess create werewolves?",
    "answer": "No. Her gift to werewolves is the mate bond, not the creation of werewolves themselves. There's a difference, and I have enough assignments without adding the creation of an entire species.",
    "aliases": [
      "Does the Moon Goddess create werewolves",
      "Who creates werewolves in Bridgits books",
      "Did the Moon Goddess create wolves"
    ],
    "next": [
      "mate_bond",
      "first_wolf"
    ]
  },
  {
    "id": "goddess_mistakes",
    "group": "goddess",
    "question": "Does the Moon Goddess ever make mistakes?",
    "answer": "In Bridgit's established shared rules, the Moon Goddess does not make mistakes. A particular story may explore its own exceptions, but I will not reveal unpublished plots or surprises.",
    "aliases": [
      "Can mate bonds go wrong?"
    ],
    "next": [
      "rejection",
      "second_chance"
    ]
  },
  {
    "id": "goddess_powers",
    "group": "goddess",
    "question": "What powers does the Moon Goddess have?",
    "answer": "Her established role here is the gift of the fated mate bond. Specific supernatural abilities and exceptions depend on the story. I won't invent powers or reveal surprises.",
    "aliases": [
      "What is the Moon Goddess’s gift",
      "What powers does the Moon Goddess have in Bridgits books",
      "Can the Moon Goddess grant the mate bond"
    ],
    "next": [
      "mate_bond",
      "goddess_creation"
    ]
  },
  {
    "id": "artemis",
    "group": "goddess",
    "question": "Who is Artemis?",
    "answer": "Traditional Artemis is associated with the hunt, wild animals and, in later traditions, the moon. She is Apollo's twin. In Bridgit's Pale Strand, Artemis is specifically the Moon Goddess who grants the wolves their mate bond.",
    "aliases": [
      "What is Artemis the goddess of?",
      "Is Artemis Apollo's sister?",
      "Is Artemis the moon goddess?"
    ],
    "next": [
      "selene",
      "goddess_name"
    ]
  },
  {
    "id": "selene",
    "group": "goddess",
    "question": "Who is Selene?",
    "answer": "Selene is the ancient Greek personification of the moon. Artemis also acquired lunar associations, but they are distinct figures in traditional mythology. I don't assume Selene is the Moon Goddess in Bridgit's books.",
    "aliases": [
      "Is Selene the goddess of the moon?",
      "What is the difference between Selene and Artemis?",
      "Is Selene your boss?"
    ],
    "next": [
      "artemis",
      "goddess_name"
    ]
  },
  {
    "id": "werewolf",
    "group": "transformation",
    "question": "What is a werewolf?",
    "answer": "In Bridgit's fictional world, a werewolf has a human side and an inner wolf with its own perspective. Shifting and the supernatural world are part of the stories. These are fictional beings, not a description of real animals.",
    "aliases": [
      "What is a wolf shifter?",
      "What does werewolf mean?",
      "How are werewolves different from humans?"
    ],
    "next": [
      "first_wolf",
      "inner_wolf"
    ]
  },
  {
    "id": "pack",
    "group": "packlife",
    "question": "What is a werewolf pack?",
    "answer": "A pack is a community with leadership, members, responsibilities and territory. Its members protect and support one another. Details differ between series, so don't assume every pack has exactly the same organization.",
    "aliases": [
      "How does a pack work?",
      "Why do wolves live in packs?",
      "What does pack mean in the books?",
      "Tell me about werewolf packs",
      "What is a pack",
      "How do werewolf packs work"
    ],
    "next": [
      "pack_hierarchy",
      "pack_infrastructure"
    ]
  },
  {
    "id": "pack_hierarchy",
    "group": "governance",
    "question": "What is pack hierarchy?",
    "answer": "An Alpha leads the pack, a Beta commonly serves as second-in-command, and a Luna may hold a recognized leadership role. Warriors defend the pack; elders, healers and ordinary members also have important responsibilities. Some authors use Gamma, Delta or Omega, but Bridgit has not established one identical rank ladder across all her worlds. A fictional title is not a measure of someone's worth.",
    "aliases": [
      "How are werewolf packs ranked?",
      "What's the order of pack ranks?",
      "What is werewolf hierarchy?",
      "Tell me about werewolf pack hierarchy",
      "What are the ranks in a werewolf pack",
      "What are Alpha Beta Gamma and Omega",
      "What is the order of pack hierarchy",
      "How does the werewolf hierarchy work",
      "What is the pack structure",
      "Tell me about pack ranks"
    ],
    "next": [
      "alpha",
      "beta",
      "luna",
      "gamma"
    ]
  },
  {
    "id": "alpha",
    "group": "governance",
    "question": "What is an Alpha?",
    "answer": "An Alpha is a pack leader responsible for the safety, decisions and welfare of the pack. Authority is a duty, not simply a title or an opportunity to boss everybody around. Particularly when the other person is your mate.",
    "aliases": [
      "What does an Alpha do?",
      "Who leads the pack?",
      "What is an Alpha wolf?",
      "Tell me about Alphas",
      "What is the role of an Alpha",
      "What is the Alpha rank"
    ],
    "next": [
      "beta",
      "alpha_heir"
    ]
  },
  {
    "id": "beta",
    "group": "governance",
    "question": "What is a Beta?",
    "answer": "A Beta commonly serves as the Alpha's second-in-command and supports the pack's leadership. The precise chain of command can vary by pack.",
    "aliases": [
      "Is the Beta second-in-command?",
      "What does a Beta do?",
      "What's below an Alpha?",
      "Tell me about Betas",
      "What is the role of a Beta",
      "What is the Beta rank"
    ],
    "next": [
      "alpha",
      "warrior"
    ]
  },
  {
    "id": "luna",
    "group": "governance",
    "question": "What is a Luna?",
    "answer": "In werewolf romance, Luna is commonly a title for an Alpha's mate with a recognized leadership role. Her responsibilities and authority depend on the pack and story. I don't reduce a Luna to simply being the Alpha's wife.",
    "aliases": [
      "What does a Luna do?",
      "Is a Luna a leader?",
      "What is a Luna wolf",
      "What is the role of the Luna",
      "Tell me about Lunas"
    ],
    "next": [
      "alpha",
      "pack_etiquette"
    ]
  },
  {
    "id": "gamma",
    "group": "governance",
    "question": "What is a Gamma?",
    "answer": "Some werewolf stories use Gamma for another senior rank or a specialist position. Bridgit hasn't established a uniform Gamma rank across her series, so I won't assign every pack the same structure.",
    "aliases": [
      "What does Gamma rank mean?",
      "Is Gamma third in command?",
      "Is there a Gamma in every pack?",
      "What is a Gamma wolf",
      "What does a Gamma do",
      "Tell me about Gammas"
    ],
    "next": [
      "beta",
      "warrior"
    ]
  },
  {
    "id": "omega",
    "group": "governance",
    "question": "What is an Omega?",
    "answer": "The meaning of Omega varies among authors and story worlds. I won't assign one definition to every Bridgit McKinney pack or imply that a member is less worthy because of a rank. Tell me which published story you mean.",
    "aliases": [
      "Are Omegas the lowest rank?",
      "What does omega mean?",
      "Is an Omega always weak?",
      "What is an Omega wolf",
      "Tell me about Omegas",
      "What is the role of an Omega"
    ],
    "next": [
      "pack_hierarchy",
      "pack"
    ]
  },
  {
    "id": "warrior",
    "group": "packlife",
    "question": "What are pack warriors?",
    "answer": "Warriors are responsible for defending the pack and its territory. Training, patrols and protective duties can differ depending on the pack. Bravery involves judgment and restraint, not simply being able to fight.",
    "aliases": [
      "What does a warrior do?",
      "Who protects the borders?",
      "Who trains the pack?"
    ],
    "next": [
      "border",
      "pack_etiquette"
    ]
  },
  {
    "id": "elders",
    "group": "governance",
    "question": "What do pack elders do?",
    "answer": "Elders and councils can help preserve traditions and advise pack leadership. Their actual authority depends on the specific story. I won't invent a single constitutional rule applying to every pack.",
    "aliases": [
      "What is the council?",
      "Can elders overrule the Alpha?",
      "Who advises the Alpha?"
    ],
    "next": [
      "alpha",
      "alpha_heir"
    ]
  },
  {
    "id": "healer",
    "group": "packlife",
    "question": "What is a pack healer?",
    "answer": "A healer is a figure who cares for pack members in a fictional story. Different packs and settings handle healing differently. I can discuss the role without giving real-world medical advice.",
    "aliases": [
      "Who looks after injured wolves?",
      "What does a healer do?"
    ],
    "next": [
      "pack",
      "warrior"
    ]
  },
  {
    "id": "lycan",
    "group": "governance",
    "question": "What is a Lycan?",
    "answer": "Bridgit's stories include Lycan royalty and werewolf packs, such as the future Lycan King introduced in Second Chances. I won't invent a universal rule about powers or biological differences; those depend on the story.",
    "aliases": [
      "Are Lycans different from werewolves?",
      "What makes a Lycan different?"
    ],
    "next": [
      "king",
      "werewolf"
    ]
  },
  {
    "id": "king",
    "group": "governance",
    "question": "What is a Lycan King?",
    "answer": "The Lycan King is a royal leadership position in the settings that have one. Individual packs still have their own Alphas and responsibilities. For instance, Second Chances introduces Draven as the future Lycan King.",
    "aliases": [
      "Who rules the Lycans?",
      "Does a king outrank an Alpha?",
      "What is a wolf king?"
    ],
    "next": [
      "alpha_heir",
      "pack_hierarchy"
    ]
  },
  {
    "id": "alpha_heir",
    "group": "governance",
    "question": "What is an Alpha heir?",
    "answer": "An Alpha heir is someone expected to inherit a leadership position. The formal rules for succession and whether a challenge or another requirement is involved depend on the particular pack. Being an heir doesn't mean already holding the current Alpha's authority.",
    "aliases": [
      "What does heir to the Alpha mean?",
      "Is the Alpha's son automatically the next Alpha?",
      "What is Alpha succession?"
    ],
    "next": [
      "alpha",
      "king"
    ]
  },
  {
    "id": "rogue",
    "group": "rogues",
    "question": "What is a rogue wolf?",
    "answer": "A rogue is generally a wolf living outside established pack membership. That does not automatically make the individual evil. Their circumstances, affiliations and choices depend on the story.",
    "aliases": [
      "Are rogues always dangerous?",
      "Can a wolf leave a pack?",
      "What does rogue mean?",
      "Tell me about rogues",
      "Tell me about rogue wolves",
      "Who are rogues",
      "What is a rogue",
      "What is a lone wolf in werewolf fiction",
      "What is a rogue werewolf"
    ],
    "next": [
      "rogue_types",
      "rogue_pack_bond"
    ]
  },
  {
    "id": "border",
    "group": "packlaw",
    "question": "Why are pack borders important?",
    "answer": "Pack territory is the area a pack calls home and protects. Visiting or crossing another pack's land can involve permission and etiquette, depending on the book. Rules need to be followed; nobody wants a border dispute over a casual visit.",
    "aliases": [
      "What is pack territory?",
      "Can wolves enter another pack's land?",
      "Who guards the border?"
    ],
    "next": [
      "warrior",
      "pack_etiquette"
    ]
  },
  {
    "id": "pack_etiquette",
    "group": "packlaw",
    "question": "How should you address an Alpha or Luna?",
    "answer": "The books portray pack leadership with respect and appropriate titles, such as Alpha or Luna. Customs vary between packs; I won't prescribe one greeting, bow or ritual for every setting. Respect is a very good place to start.",
    "aliases": [
      "What is werewolf etiquette?",
      "Do wolves bow to an Alpha?",
      "Do they use titles?"
    ],
    "next": [
      "luna",
      "alpha"
    ]
  },
  {
    "id": "pack_link",
    "group": "packlife",
    "question": "What is a pack link?",
    "answer": "A pack link is a fictional connection that allows pack members to communicate mentally in stories where it exists. It is not the same as the relationship between fated mates. The exact limits depend on that book.",
    "aliases": [
      "Can pack members mindlink?",
      "How do wolves communicate within their packs?",
      "Is the pack link the mate bond?",
      "What is a mindlink",
      "Can wolves communicate telepathically with their pack"
    ],
    "next": [
      "wolf_talk",
      "mate_bond"
    ]
  },
  {
    "id": "wolf_talk",
    "group": "transformation",
    "question": "Can a human talk to their wolf?",
    "answer": "Yes. In Bridgit's world, the human and inner wolf have distinct perspectives, and they can have conversations and disagree. They are partners in one life, not opponents by default. I quite understand the need for peaceful negotiations.",
    "aliases": [
      "Do wolves have their own voice?",
      "Can the wolf and human disagree?",
      "Can an Alpha talk to his wolf?"
    ],
    "next": [
      "inner_wolf",
      "first_wolf"
    ]
  },
  {
    "id": "inner_wolf",
    "group": "transformation",
    "question": "Do wolves have their own personality?",
    "answer": "The inner wolf and human can have different opinions, instincts and feelings. Their partnership is an important part of the stories. An Alpha's wolf should not belittle the human side, and the way their relationship is portrayed can vary by book.",
    "aliases": [
      "Are the human and wolf separate personalities?",
      "Is the inner wolf independent?",
      "Can a wolf have opinions?",
      "What is an inner wolf",
      "Tell me about the inner wolf",
      "What is the difference between a human and their wolf"
    ],
    "next": [
      "wolf_talk",
      "mate_recognition"
    ]
  },
  {
    "id": "real_wolves",
    "group": "folklore",
    "question": "Do real wolves have Alphas and Betas like this?",
    "answer": "Not in the rigid fictional sense. L. David Mech's 1999 study and the National Park Service describe typical wild packs as family groups guided by their parents, with variations. Dominance can exist, but a constant contest for Alpha, Beta and Omega offices is not the usual wild-pack structure. Fiction uses those ranks as storytelling conventions.",
    "aliases": [
      "Is this how wolves behave in nature?",
      "Are real wolf packs like werewolf packs?",
      "Is the alpha wolf theory real?",
      "Are real wild wolf packs led by Alphas",
      "Are alpha wolves a myth",
      "Do real wolves have an Alpha hierarchy",
      "What is a real wolf pack",
      "Does an Alpha wolf fight for leadership in nature"
    ],
    "next": [
      "rogue_dispersal",
      "pack_hierarchy"
    ]
  },
  {
    "id": "alpha_command",
    "group": "governance",
    "question": "What is an Alpha command?",
    "answer": "An Alpha's command can carry supernatural authority in werewolf fiction. How powerful it is, who it affects and when it can be resisted depend on the individual story. Leadership also involves judgment and responsibility.",
    "aliases": [
      "What does an Alpha order do?",
      "Can an Alpha command another wolf?",
      "Do wolves have to obey an Alpha?",
      "What is an Alpha voice",
      "What is a command voice",
      "What is an Alpha aura"
    ],
    "next": [
      "alpha",
      "pack_hierarchy"
    ]
  },
  {
    "id": "alpha_female",
    "group": "governance",
    "question": "Can a woman be an Alpha?",
    "answer": "A female Alpha is a possible leadership role in werewolf fiction; a Luna and a female Alpha need not mean the same thing. The rules of succession and leadership depend on the particular pack in Bridgit's books.",
    "aliases": [
      "Can a female wolf lead a pack?",
      "Is a female Alpha possible?"
    ],
    "next": [
      "alpha",
      "luna"
    ]
  },
  {
    "id": "packhouse",
    "group": "packlife",
    "question": "What is a pack house?",
    "answer": "A pack house is commonly a shared home or gathering place for a pack's leadership and members. Its layout and who lives there vary by story. Think of it as a community's center rather than assuming everyone shares one bedroom.",
    "aliases": [
      "What does packhouse mean?",
      "Where does the pack live?"
    ],
    "next": [
      "pack",
      "pack_hierarchy"
    ]
  },
  {
    "id": "fullmoon",
    "group": "transformation",
    "question": "Do werewolves have to shift during a full moon?",
    "answer": "Full-moon transformations are common in traditional werewolf fiction, but not a universal rule. Bridgit's stories have their own shifting rules and exceptions, so I won't impose a full-moon requirement on every pack.",
    "aliases": [
      "Do wolves shift on a full moon?",
      "Can werewolves shift whenever they want?"
    ],
    "next": [
      "werewolf",
      "first_wolf"
    ]
  },
  {
    "id": "silver",
    "group": "transformation",
    "question": "Are werewolves allergic to silver?",
    "answer": "Silver and wolfsbane appear in some werewolf legends and fantasy stories. Their effects aren't identical across all fictional worlds. I can explain a particular published book's rules where they have been established.",
    "aliases": [
      "Does silver hurt werewolves?",
      "What about wolfsbane?"
    ],
    "next": [
      "vulnerabilities",
      "shift_limits"
    ]
  },
  {
    "id": "first_wolf",
    "group": "transformation",
    "question": "When does a werewolf get their wolf?",
    "answer": "The established rule is that a werewolf receives their inner wolf on their eighteenth birthday. Before the wolf arrives, they cannot recognize a fated mate through that wolf. The exact first-shift scene can vary by character and story.",
    "aliases": [
      "What age do wolves get their inner wolf?",
      "When do they first shift?",
      "Can a child already recognize a mate?",
      "At what age does the inner wolf arrive",
      "What age does a werewolf get their wolf",
      "At what age can a werewolf recognize a mate",
      "How old do you have to be to get your wolf",
      "What happens at age eighteen"
    ],
    "next": [
      "mate_recognition",
      "inner_wolf"
    ]
  },
  {
    "id": "mate_bond",
    "group": "bonds",
    "question": "What is a mate bond?",
    "answer": "A mate bond is a supernatural connection granted by the Moon Goddess in Bridgit's werewolf stories. The inner wolf recognizes the mate, and the connection can develop through the relationship and marking. Fate is not the same as an obligation to ignore someone's choices.",
    "aliases": [
      "What does fated mate mean?",
      "What is the gift of the Moon Goddess?",
      "How does the mate bond work?",
      "What is a fated mate",
      "Tell me about mate bonds",
      "Tell me about fated mates",
      "What are mate bonds",
      "How do mate bonds work",
      "What are the mate bond rules"
    ],
    "next": [
      "mate_recognition",
      "bond_completion",
      "consent"
    ]
  },
  {
    "id": "mate_recognition",
    "group": "bonds",
    "question": "How do werewolves recognize their mates?",
    "answer": "In Bridgit's shared rules, the wolf recognizes the mate, often before the human accepts it. Since the wolf arrives on the eighteenth birthday, recognition through that wolf cannot occur earlier. Some stories portray scent or an overwhelming pull; the exact sensory presentation depends on the characters and story.",
    "aliases": [
      "What happens when they meet a mate?",
      "Can the human miss the bond?"
    ],
    "next": [
      "first_wolf",
      "mate_bond"
    ]
  },
  {
    "id": "mark",
    "group": "bonds",
    "question": "What is a mate mark?",
    "answer": "A mate mark is a small, distinctive mark resembling a tattoo. Mates may mark each other, and every mark is different. It can deepen the supernatural bond; exactly when certain abilities emerge depends on the established story rules.",
    "aliases": [
      "Why do mates mark each other?",
      "What does the mark look like?",
      "Is a mate mark like a tattoo?",
      "Tell me about mate marking",
      "What is mate marking",
      "What is the mating bite in werewolf fiction"
    ],
    "next": [
      "bond_completion",
      "bond_feeling"
    ]
  },
  {
    "id": "bond_feeling",
    "group": "bonds",
    "question": "Can mates feel each other's emotions?",
    "answer": "Marking deepens the bond so each mate feels the other's presence and emotions, not unrestricted access to thoughts. The connection can also carry the feelings of the other wolf. A particular story may establish limits on when or how wolves communicate, so I won't assume every form of telepathy begins at the same point.",
    "aliases": [
      "Can mates read each other's minds?",
      "Can wolves speak to their mates through the bond?",
      "What can a completed bond do?",
      "Can mates read each others minds through the bond",
      "Is a mate bond telepathic",
      "Can mates sense each others feelings"
    ],
    "next": [
      "mate_emotions",
      "bond_betrayal"
    ]
  },
  {
    "id": "second_chance",
    "group": "secondchances",
    "question": "Can a wolf have a second mate?",
    "answer": "Yes. In Bridgit's shared mate-bond rules, second-chance mates are always possible in every book, though there is no guarantee of when a particular character will find another mate. A second bond does not erase or betray the first. Second Chances explores this premise.",
    "aliases": [
      "Can someone find a second-chance mate?",
      "What happens if a mate dies?",
      "Can the Goddess give someone another mate?",
      "What is a second chance mate",
      "Tell me about second chance mates",
      "What are second chance mates",
      "What is a second chance mate bond",
      "Can a werewolf have two fated mates over their lifetime"
    ],
    "next": [
      "second_paths",
      "widowed_mate"
    ]
  },
  {
    "id": "rejection",
    "group": "rejection",
    "question": "Can a werewolf reject their mate?",
    "answer": "Yes. In Bridgit's world, rejection is a formal act spoken face to face; a letter or message cannot do it. The rejected mate remains bonded until the second side completes the rejection. The final severing hurts both mates. These are supernatural story rules, and I will not reveal the outcome for any particular couple.",
    "aliases": [
      "Can a fated mate say no?",
      "What happens if a mate rejects the other?",
      "How does rejection work?",
      "What is a rejected mate bond",
      "Tell me about rejected mates",
      "Tell me about mate bond rejection",
      "What is rejection in werewolf romance",
      "Can a mate reject another mate",
      "Can the mate bond be broken",
      "What does a rejected mate mean",
      "Can wolves reject their fated mates"
    ],
    "next": [
      "rejection_ritual",
      "rejection_incomplete",
      "rejection_pain"
    ]
  },
  {
    "id": "mark_fade",
    "group": "rejection",
    "question": "Does a mate mark disappear after rejection?",
    "answer": "Under the shared mate-bond rules, the mark fades when the rejection is completed. The human and inner wolf may recover at different rates. Every story handles its characters' experiences in its own way.",
    "aliases": [
      "What happens to a mark after the bond is severed?"
    ],
    "next": [
      "rejection_final",
      "rejection_recovery"
    ]
  },
  {
    "id": "human_mate",
    "group": "bonds",
    "question": "Can a werewolf have a human mate?",
    "answer": "Some of Bridgit's fictional worlds allow human mates. The rules about their bonds and families vary from story to story. I won't assume they apply to every pack.",
    "aliases": [
      "Can a human be a fated mate?",
      "Are all mates werewolves?",
      "Can humans and wolves have children?",
      "What is a human mate",
      "Can a werewolf mate with a human",
      "Can humans be fated mates"
    ],
    "next": [
      "mate_bond",
      "werewolf"
    ]
  },
  {
    "id": "age_gap",
    "group": "bonds",
    "question": "Can the Moon Goddess give someone an older or younger mate?",
    "answer": "In Bridgit's werewolf world, mate recognition through the inner wolf begins only after the wolf arrives at eighteen. Characters may have different ages; the particulars depend on the story.",
    "aliases": [
      "Can fated mates have an age difference?",
      "Must mates be the same age?"
    ],
    "next": [
      "first_wolf",
      "mate_recognition"
    ]
  },
  {
    "id": "consent",
    "group": "bonds",
    "question": "Does a mate bond mean you have to accept your mate?",
    "answer": "The stories explore the conflict between fate and individual choice. Characters can accept or resist a bond, and formal rejection is possible. A supernatural connection never makes consent unimportant.",
    "aliases": [
      "Can you refuse the bond?",
      "Is acceptance compulsory?",
      "Does fate take away free will?"
    ],
    "next": [
      "rejection",
      "mate_bond"
    ]
  },
  {
    "id": "folklore_history",
    "group": "folklore",
    "question": "How do traditional werewolf legends differ from modern romance?",
    "answer": "Ancient and medieval stories often explore transformation, punishment, loyalty, secrecy and the boundary between human and animal. Some wolves are frightening; others are sympathetic. The elaborate pack offices, Moon Goddess and supernatural romance bonds familiar from modern fiction are later storytelling conventions, not a universal body of ancient rules. Bridgit has her own carefully established world.",
    "aliases": [
      "Tell me about historical werewolf folklore",
      "What is the history of werewolf lore",
      "What is the difference between folklore and modern werewolf romance",
      "Are fated mates traditional werewolf lore",
      "How has werewolf fiction changed",
      "Tell me about werewolf folklore"
    ],
    "next": [
      "lycaon_story",
      "bisclavret",
      "romance_lore"
    ]
  },
  {
    "id": "lycaon_story",
    "group": "folklore",
    "question": "What is the myth of King Lycaon?",
    "answer": "In Ovid's Metamorphoses, Lycaon, a king of Arcadia, gravely violates the obligations of hospitality and attempts to deceive Jupiter, the Roman counterpart of Zeus. He is transformed into a wolf as punishment. It is a famous transformation legend, not an account of the creation of Bridgit's werewolves or proof that historical werewolves existed.",
    "aliases": [
      "Tell me about King Lycaon",
      "Who was Lycaon",
      "Who was the first werewolf in Greek mythology",
      "Why did Zeus turn Lycaon into a wolf",
      "What is the Greek origin of werewolves",
      "Tell me about Lycaon and Zeus"
    ],
    "next": [
      "bisclavret",
      "folklore_history"
    ]
  },
  {
    "id": "bisclavret",
    "group": "folklore",
    "question": "What is the story of Bisclavret?",
    "answer": "Marie de France's twelfth-century lai tells of a nobleman who becomes a wolf regularly and needs his clothes to regain his human form. His wife betrays him by arranging for those clothes to be taken, leaving him trapped in wolf form. A king recognizes his unusual loyalty, and the truth eventually emerges. It explores humanity and betrayal rather than modern fated-mate mechanics.",
    "aliases": [
      "Tell me about Bisclavret",
      "Who was Bisclavret",
      "What is Marie de France's werewolf story",
      "What is the medieval werewolf poem",
      "Why did Bisclavret lose his clothes",
      "What happened to the werewolf's wife in Bisclavret"
    ],
    "next": [
      "folklore_history",
      "soulmate_roots"
    ]
  },
  {
    "id": "soulmate_roots",
    "group": "folklore",
    "question": "What is the connection between Plato and soul mates?",
    "answer": "In Plato's Symposium, the character Aristophanes tells a myth of humans originally joined in double bodies, divided by Zeus, who then long for their other halves. It is a literary and philosophical precursor to some modern soulmate imagery, not proof that all romance tropes descend directly from Plato. It says nothing about wolf packs or the Moon Goddess.",
    "aliases": [
      "Where did the idea of soul mates come from",
      "What did Plato say about soul mates",
      "Tell me about Plato's Symposium and soul mates",
      "Did Plato invent fated mates",
      "What is Aristophanes's myth of the missing half"
    ],
    "next": [
      "mate_bond",
      "romance_lore"
    ]
  },
  {
    "id": "romance_lore",
    "group": "folklore",
    "question": "What are modern werewolf romance tropes?",
    "answer": "Fated mates, rival packs, Alpha leadership, secret supernatural communities, human mates, rejection and second chances are recurring devices in contemporary werewolf romance. Authors use them differently. There is no single community rulebook, and our books follow Bridgit's own canon rather than automatically adopting every convention found in other stories.",
    "aliases": [
      "Tell me about modern werewolf romance",
      "What are the common werewolf romance rules",
      "What is contemporary werewolf lore",
      "What is common in Wattpad werewolf stories",
      "What are common paranormal romance tropes",
      "Tell me about fated mate stories"
    ],
    "next": [
      "mate_bond",
      "pack_hierarchy",
      "folklore_history"
    ]
  },
  {
    "id": "folklore_origins",
    "group": "folklore",
    "question": "How do werewolves originate in folklore and fiction?",
    "answer": "Older stories give many origins, including curses, magical transformations and inherited conditions. Modern fiction may use ancestry, a bite or other supernatural causes. Bridgit's shared rule establishes when an inner wolf arrives, but I won't assume she uses every fictional turning mechanism. Her Moon Goddess gives the mate bond; she does not create werewolves.",
    "aliases": [
      "Are werewolves born or made",
      "Can a werewolf become a werewolf from a bite",
      "Can humans turn into werewolves",
      "Are werewolves cursed or born",
      "How does someone become a werewolf",
      "How are werewolves created"
    ],
    "next": [
      "first_wolf",
      "goddess_creation",
      "turning_law"
    ]
  },
  {
    "id": "leadership_models",
    "group": "governance",
    "question": "How do werewolf packs choose their Alpha?",
    "answer": "Fictional packs may inherit leadership, choose a successor by merit or council decision, or recognize supernatural authority. An Alpha challenge is another story device. In Bridgit's books, succession is tied to the particular pack and storyline; being an Alpha's child does not necessarily mean holding the Alpha's authority today.",
    "aliases": [
      "How does a wolf become an Alpha",
      "How is an Alpha chosen",
      "Is the Alpha hereditary",
      "Can an Alpha be elected",
      "How does pack succession work",
      "Can a Beta become Alpha",
      "How does a pack choose its leader"
    ],
    "next": [
      "alpha_heir",
      "alpha_challenge",
      "elders"
    ]
  },
  {
    "id": "delta",
    "group": "governance",
    "question": "What is a Delta in a werewolf pack?",
    "answer": "Some authors use Gamma or Delta for specialist officers responsible for protection, training or administration. There is no universally accepted order for those titles. Bridgit has not established one identical ladder of such ranks across all her books, so I won't invent one.",
    "aliases": [
      "What does Delta mean",
      "What does a Delta do",
      "Is Delta below Gamma",
      "What is a Gamma or Delta",
      "What is a Delta wolf",
      "Do packs have Deltas"
    ],
    "next": [
      "gamma",
      "warrior",
      "pack_hierarchy"
    ]
  },
  {
    "id": "members",
    "group": "packlife",
    "question": "What do ordinary pack members do?",
    "answer": "Most fictional pack members are people with families, work, friendships and daily responsibilities, not simply soldiers. A pack needs many kinds of work, including food, education and care for its members. My children would certainly collapse the organizational chart if every family member were expected to be a warrior.",
    "aliases": [
      "What are pack members",
      "Do werewolves have jobs",
      "What does an ordinary wolf do",
      "What is everyday life in a pack",
      "Are all pack members warriors",
      "Can werewolves have normal careers"
    ],
    "next": [
      "pack_infrastructure",
      "packhouse",
      "warrior"
    ]
  },
  {
    "id": "omega_distinction",
    "group": "governance",
    "question": "Is a pack Omega the same as an Omegaverse Omega?",
    "answer": "No. Some pack stories use Omega as a social rank or role, whereas Omegaverse is a separate fictional convention using Alpha, Beta and Omega as imagined biological or social categories. The two overlap in terminology, not necessarily in meaning. Neither fictional framework describes real wolf biology or human social rank.",
    "aliases": [
      "What is the difference between a pack Omega and Omegaverse",
      "Is Omegaverse the same as werewolf romance",
      "Are all Omega wolves biological Omegas",
      "Does Omega always mean a submissive wolf"
    ],
    "next": [
      "omega",
      "real_wolves"
    ]
  },
  {
    "id": "pack_infrastructure",
    "group": "packlife",
    "question": "How does a werewolf pack function day to day?",
    "answer": "A pack is a community, not just a hierarchy. Fictional packs may organize education, care, housing, work, supplies, diplomacy and protection, with different members contributing. The exact institutions and job assignments depend on each story. As an Alpha, I can assure you that leadership involves a great deal more than dramatic entrances.",
    "aliases": [
      "Who runs a pack",
      "How do packs organize daily life",
      "Do packs have schools and hospitals",
      "What does a pack need to function",
      "How do pack members support each other",
      "Who manages the pack's affairs"
    ],
    "next": [
      "members",
      "packhouse",
      "healer"
    ]
  },
  {
    "id": "pack_bond",
    "group": "packlife",
    "question": "What is a pack bond?",
    "answer": "Some stories give pack members a supernatural mental connection, sometimes mediated by pack leadership. Authors decide who can communicate, how far the link reaches and whether joining or leaving affects it. It is distinct from the fated mate bond in Bridgit's world. I won't assume that a particular ritual or link rule applies to every pack.",
    "aliases": [
      "How does a pack bond work",
      "Can all pack members talk through a mindlink",
      "How does an Alpha communicate with the pack",
      "What is pack telepathy",
      "Is the pack bond anchored by the Alpha",
      "Is the pack bond the same as a mating bond"
    ],
    "next": [
      "pack_link",
      "joining_pack",
      "mate_bond"
    ]
  },
  {
    "id": "joining_pack",
    "group": "packlife",
    "question": "How does a werewolf join a pack?",
    "answer": "Admission in fiction can involve invitation, agreement, oath or membership rituals, depending on the setting. Some worlds connect new membership to a pack link; others do not. In Bridgit's stories, pack membership and permission are governed by the particular pack and plot. There is no one universal ritual.",
    "aliases": [
      "Can a rogue join a pack",
      "How are wolves accepted into packs",
      "Can someone change packs",
      "How does a wolf leave one pack and join another",
      "Do wolves need a blood oath to join a pack"
    ],
    "next": [
      "rogue",
      "pack_bond",
      "pack_law"
    ]
  },
  {
    "id": "secrecy",
    "group": "packlaw",
    "question": "What is the secrecy rule in werewolf fiction?",
    "answer": "Many paranormal settings use secrecy to protect the supernatural community and create conflict between its world and the human one. Sometimes that rule is called the Veil. Its scope and consequences are entirely fictional and author-dependent; I won't invent a universal penalty or suggest real-world ways to hide wrongdoing.",
    "aliases": [
      "What is the Veil",
      "Why do werewolves hide from humans",
      "Can werewolves reveal themselves to humans",
      "What happens if a human finds out about werewolves",
      "What is the masquerade in werewolf fiction"
    ],
    "next": [
      "pack_law",
      "territory_law",
      "human_mate"
    ]
  },
  {
    "id": "human_cover",
    "group": "packlife",
    "question": "How do werewolf packs interact with human society?",
    "answer": "Fiction often depicts pack members working, owning property, participating in their communities and balancing supernatural duties with ordinary human life. Some stories make that dual identity a source of tension. Bridgit's books differ in how much the supernatural world intersects with human society. I discuss the storytelling, not real-life deception or evasion.",
    "aliases": [
      "Do packs own businesses",
      "Do wolves live among humans",
      "Are pack members allowed to work in human towns",
      "How do packs fit into the modern world"
    ],
    "next": [
      "members",
      "secrecy",
      "pack_infrastructure"
    ]
  },
  {
    "id": "territory_law",
    "group": "packlaw",
    "question": "What happens when a wolf crosses another pack's border?",
    "answer": "Pack territories in fiction are protected homes and can also be political boundaries. Entering without permission may create a dispute or a serious breach of etiquette, depending on the setting. Bridgit's packs take borders seriously, but the rules and penalties depend on the pack and story. I won't claim every trespass automatically causes war.",
    "aliases": [
      "What is territorial sovereignty",
      "Are wolves allowed to cross pack borders",
      "What happens to trespassers in a werewolf pack",
      "Can a pack cross another pack's land",
      "What is border etiquette",
      "Do packs need permission to enter another territory"
    ],
    "next": [
      "border",
      "sanctuary",
      "pack_law"
    ]
  },
  {
    "id": "pack_law",
    "group": "packlaw",
    "question": "What is pack law?",
    "answer": "In werewolf fiction, pack law describes the customs and rules that organize leadership, membership, territory, protection, secrecy and dispute resolution. Some settings use councils and formal traditions; others rely on a pack's Alpha. Authors establish their own consequences and exceptions. Bridgit's stories do not share every law or punishment from other fictional worlds.",
    "aliases": [
      "Tell me about pack law",
      "What are the laws of a werewolf pack",
      "What are pack rules",
      "What is the werewolf code",
      "What are the core rules of pack law",
      "Who makes werewolf pack laws"
    ],
    "next": [
      "loyalty_law",
      "territory_law",
      "justice"
    ]
  },
  {
    "id": "loyalty_law",
    "group": "packlaw",
    "question": "Do pack members owe absolute loyalty to their Alpha?",
    "answer": "Loyalty, respect and mutual protection are common pack values. Some stories portray strong supernatural obligations, but that doesn't make obedience or cruelty automatically right. Bridgit's wolves are characters with choices and responsibilities. Whether a command or political dispute can be challenged depends on their particular pack.",
    "aliases": [
      "What is loyalty to the pack",
      "Can a wolf disobey the Alpha",
      "What happens if a wolf betrays the pack",
      "Can a pack member disagree with the Alpha",
      "What is pack loyalty"
    ],
    "next": [
      "alpha_command",
      "kin_law",
      "justice"
    ]
  },
  {
    "id": "kin_law",
    "group": "packlaw",
    "question": "What is the taboo against harming a packmate?",
    "answer": "Many fictional societies treat betrayal and harm within the pack as grave offenses because community survival depends on trust. A story may distinguish a sanctioned challenge from an unlawful attack. Consequences vary by story, and I don't endorse real-world violence or assign a universal supernatural penalty.",
    "aliases": [
      "What is kin slaying in werewolf fiction",
      "What happens if a wolf betrays another pack member",
      "Can a wolf fight a packmate",
      "What happens if a wolf attacks a packmate"
    ],
    "next": [
      "justice",
      "alpha_challenge",
      "pack_law"
    ]
  },
  {
    "id": "turning_law",
    "group": "packlaw",
    "question": "What is unauthorized turning in werewolf fiction?",
    "answer": "Some fictional worlds make turning humans possible and restrict it through pack laws because it brings new responsibilities and risks. This is not a universal convention; some worlds don't allow bite-induced turning at all. Bridgit's shared mate-bond rules do not establish a blanket turning law.",
    "aliases": [
      "Can a wolf turn a human without permission",
      "Is a werewolf bite forbidden",
      "Does the Alpha control who becomes a werewolf",
      "Can anyone turn a human into a werewolf"
    ],
    "next": [
      "folklore_origins",
      "secrecy",
      "pack_law"
    ]
  },
  {
    "id": "alpha_challenge",
    "group": "packlaw",
    "question": "What is an Alpha challenge?",
    "answer": "In some fantasy settings, a formal challenge is one means of disputing pack leadership. It may be governed by elders, pack traditions or eligibility requirements. Authors decide whether the challenge is a contest, hearing or another ritual. It is not always a fight to the death, and I won't impose it on every Bridgit McKinney pack.",
    "aliases": [
      "Can someone challenge an Alpha",
      "What happens if an Alpha is challenged",
      "Can a rival become Alpha through a challenge",
      "What is a challenge for leadership",
      "How does an Alpha lose leadership"
    ],
    "next": [
      "leadership_models",
      "alpha_heir",
      "justice"
    ]
  },
  {
    "id": "justice",
    "group": "packlaw",
    "question": "How do packs enforce their laws?",
    "answer": "Pack-law stories often use Alpha decisions, councils, hearings or ritual challenges to resolve conflict. Fictional consequences can range from additional responsibilities or loss of rank to banishment and, in harsher settings, severe penalties. These are author-specific plot devices, not a universal legal system or guidance for real disputes.",
    "aliases": [
      "What is pack justice",
      "Who judges pack disputes",
      "What is a pack tribunal",
      "Can elders hold trials",
      "What are punishments for breaking pack law",
      "How do werewolves deal with traitors"
    ],
    "next": [
      "elders",
      "rogue_exiles",
      "sanctuary"
    ]
  },
  {
    "id": "sanctuary",
    "group": "packlaw",
    "question": "What is sanctuary or neutral ground in a werewolf story?",
    "answer": "In some fictional settings, neutral ground lets rivals meet without ordinary hostilities, allowing diplomacy, trade, meetings and negotiations. A story may establish protection through tradition, a council or mutual agreement. Whether a location is actually neutral depends on the particular world.",
    "aliases": [
      "What is neutral territory",
      "Can rival packs meet on neutral ground",
      "What is pack sanctuary",
      "Why are there safe places for pack negotiations"
    ],
    "next": [
      "territory_law",
      "elders",
      "cross_pack"
    ]
  },
  {
    "id": "mating_law",
    "group": "packlaw",
    "question": "How does pack law treat fated mates?",
    "answer": "Werewolf romance often creates tension when a supernatural connection crosses political boundaries or threatens an alliance. Pack traditions might protect mates or pressure them to comply with expectations. In Bridgit's stories, a mate bond is the Moon Goddess's gift, not permission for others to override a character's choice. The precise political rules differ by story.",
    "aliases": [
      "Are mates protected by pack law",
      "Can an Alpha stop a mating",
      "Do rival packs allow mates to be together",
      "What are mating rights in pack law",
      "Can pack rules interfere with a mate bond"
    ],
    "next": [
      "cross_pack",
      "consent",
      "pack_law"
    ]
  },
  {
    "id": "council_variations",
    "group": "packlaw",
    "question": "Do all werewolf stories have a High Council?",
    "answer": "No. Some fictional packs have local elders or regional councils; other worlds give the Alpha more independent authority. Games such as Werewolf: The Apocalypse have their own named fictional codes and mythology, which should not be imported into Bridgit's world. I can describe general conventions without pretending they are our rules.",
    "aliases": [
      "What is a High Council in werewolf fiction",
      "Is there one universal werewolf council",
      "What does the werewolf council do",
      "Is pack law the same in every story",
      "What about the Litany in Werewolf the Apocalypse"
    ],
    "next": [
      "elders",
      "pack_law"
    ]
  },
  {
    "id": "rogue_types",
    "group": "rogues",
    "question": "What kinds of rogues appear in werewolf fiction?",
    "answer": "Rogues can be exiles, voluntary wanderers, refugees from a destroyed pack, wolves escaping unfair leadership or characters simply choosing independence. In some stories separation damages a supernatural connection; in others rogues remain fully capable. Being outside a pack doesn't determine whether someone is good, dangerous or even alone.",
    "aliases": [
      "What are the different types of rogue wolves",
      "Are there different types of rogues",
      "Why do wolves become rogues",
      "How do werewolves become rogues",
      "Are all rogues criminals",
      "Why would a wolf leave the pack"
    ],
    "next": [
      "rogue_exiles",
      "rogue_wanderers",
      "rogue_feral"
    ]
  },
  {
    "id": "rogue_feral",
    "group": "rogues",
    "question": "Do rogue wolves become feral?",
    "answer": "Some fantasy worlds portray loss of the pack bond as causing loneliness, distress or loss of control. Others portray independent wolves who remain entirely rational. It is a fictional condition, not a rule of wolf biology or a description of human mental illness. Bridgit's books do not establish that every rogue becomes feral.",
    "aliases": [
      "Does leaving a pack make a werewolf feral",
      "Do rogues lose their minds",
      "Can a rogue lose control of their wolf",
      "What is a feral rogue",
      "Does a rogue go crazy after leaving a pack"
    ],
    "next": [
      "rogue_types",
      "rogue_pack_bond",
      "rogue_wanderers"
    ]
  },
  {
    "id": "rogue_exiles",
    "group": "rogues",
    "question": "Why might a werewolf be exiled?",
    "answer": "A fictional pack might banish a member for serious betrayal, violating customs or political conflict. In other stories, unjust leaders force out innocent people. Exile is one route to rogue status, not proof of criminality. The specific rules and consequences belong to that story.",
    "aliases": [
      "How does a wolf become an exile",
      "What is banishment in a werewolf pack",
      "Can a wolf be kicked out of a pack",
      "Why are wolves banished",
      "What is an exiled rogue"
    ],
    "next": [
      "rogue_types",
      "justice",
      "joining_pack"
    ]
  },
  {
    "id": "rogue_wanderers",
    "group": "rogues",
    "question": "Can a rogue be a peaceful wanderer?",
    "answer": "Yes, in fictional worlds an independent wolf may seek freedom, peace, a new home or safety after losing their community. Others choose to travel or keep to themselves. It depends on the character rather than the label. I would judge a wolf by their choices, not simply by their membership status.",
    "aliases": [
      "Can rogues choose to leave",
      "Can rogues be good",
      "Are there innocent rogue wolves",
      "Can a wolf leave a bad Alpha",
      "What is a reluctant wanderer",
      "Are rogue wolves always alone"
    ],
    "next": [
      "rogue_types",
      "joining_pack",
      "rogue_dispersal"
    ]
  },
  {
    "id": "rogue_dispersal",
    "group": "rogues",
    "question": "Do real wolves leave their birth pack?",
    "answer": "Some wild wolves leave their natal family group to establish a new territory or find a partner. That natural dispersal isn't the same as a fictional exile or supernatural rogue status. Real wolves may also travel singly for a period, and different populations and individuals behave differently.",
    "aliases": [
      "Do wolves disperse naturally",
      "Can a young wolf start a new pack",
      "Do wolves leave to find a mate",
      "What is a dispersing wolf",
      "Are real lone wolves rogues"
    ],
    "next": [
      "real_wolves",
      "rogue_types"
    ]
  },
  {
    "id": "rogue_pack_bond",
    "group": "rogues",
    "question": "Can a rogue still have a mate bond?",
    "answer": "In stories, the pack link and mate bond are usually distinct ideas. A wolf who leaves a pack may lose membership-related connections if the story provides for them, but that doesn't automatically sever a fated mate bond. In Bridgit's canon the bond is the Moon Goddess's gift and formal rejection has its own rules.",
    "aliases": [
      "Does a rogue lose their mate bond when leaving a pack",
      "Can a rogue find their fated mate",
      "Do rogues lose their pack link",
      "Are rogue and mate bonds the same",
      "Can a rogue have a mate"
    ],
    "next": [
      "rejection",
      "mate_bond",
      "joining_pack"
    ]
  },
  {
    "id": "rogue_comparison",
    "group": "rogues",
    "question": "What is the difference between pack wolves and rogues?",
    "answer": "Pack members typically share community, leadership and resources. Fictional rogues may lack that support or choose independence; some form other groups. Writers use the contrast for stories about belonging, obligation and freedom. A rogue isn't automatically mentally unstable, weaker or a threat.",
    "aliases": [
      "Compare pack wolves and rogues",
      "How do rogues differ from pack wolves",
      "Are packs safer than being a rogue",
      "Why do some packs fear rogues",
      "Is a rogue weaker than a pack wolf"
    ],
    "next": [
      "rogue_types",
      "pack",
      "real_wolves"
    ]
  },
  {
    "id": "shifting",
    "group": "transformation",
    "question": "How do werewolves shift?",
    "answer": "Werewolf stories vary: transformation may be voluntary, tied to strong emotion, limited by training or connected with the moon. The circumstances are fictional, and each author's rules should remain consistent. In Bridgit's shared canon the wolf arrives at eighteen; not every shifting rule or first-shift experience is identical between stories.",
    "aliases": [
      "What triggers a werewolf transformation",
      "Can werewolves control their shift",
      "Is shifting voluntary",
      "Does anger make a werewolf shift",
      "What causes a werewolf to shift",
      "Do werewolves turn into wolves at will"
    ],
    "next": [
      "first_wolf",
      "fullmoon",
      "forms"
    ]
  },
  {
    "id": "forms",
    "group": "transformation",
    "question": "What forms can a werewolf take?",
    "answer": "Some fiction imagines a werewolf as a large four-legged wolf, while others use a partly human monster or multiple forms. Clothes and physical changes are treated differently by different writers; Bisclavret even depends on clothing as a magical plot device. Bridgit's individual stories determine the exact form and consequences.",
    "aliases": [
      "Do werewolves look like real wolves",
      "Are werewolves bipedal or four legged",
      "Does a werewolf become a giant wolf",
      "What happens to clothes when wolves shift",
      "Do werewolves have monster forms",
      "What does a shifted wolf look like"
    ],
    "next": [
      "shifting",
      "bisclavret",
      "shift_limits"
    ]
  },
  {
    "id": "shift_limits",
    "group": "transformation",
    "question": "What limits do werewolves have when shifting?",
    "answer": "Fictional transformation may cost stamina or carry injuries between forms; some stories give unusually fast healing, while others make shifting difficult or dangerous. No single rule is universal, and those supernatural effects aren't medical claims. Bridgit's story-specific canon decides how the transformation works.",
    "aliases": [
      "Do werewolves get tired from shifting",
      "Does shifting use energy",
      "Do injuries carry over between forms",
      "Can wolves shift when hurt",
      "Can werewolves heal quickly",
      "How long can a werewolf stay shifted"
    ],
    "next": [
      "shifting",
      "silver",
      "inner_wolf"
    ]
  },
  {
    "id": "vulnerabilities",
    "group": "transformation",
    "question": "What are common werewolf weaknesses in fiction?",
    "answer": "Silver, wolfsbane and other magical or physical limitations appear in various fantasy traditions. Some authors give wolves heightened senses or rapid recovery with corresponding limitations; others do not. Treat them as story-specific devices, not directions for harming a real animal or real person.",
    "aliases": [
      "What are werewolf weaknesses",
      "Are all werewolves harmed by silver",
      "Is wolfsbane dangerous to a werewolf",
      "Can werewolves be hurt by mountain ash",
      "Are there supernatural weaknesses in werewolf stories",
      "Do werewolves have weaknesses"
    ],
    "next": [
      "silver",
      "shift_limits",
      "folklore_origins"
    ]
  },
  {
    "id": "sensory_recognition",
    "group": "bonds",
    "question": "Do werewolves recognize mates by scent?",
    "answer": "Scent, a spark or a strong physical pull are common romance devices, but different authors use different signals. Bridgit's shared canon says the inner wolf recognizes the mate, sometimes before the human is willing to accept it. Recognition through the wolf cannot occur before the wolf arrives at eighteen.",
    "aliases": [
      "How does a werewolf smell their mate",
      "What does mate scent mean",
      "Do fated mates recognize each other instantly",
      "Is a mate bond a physical pull",
      "Can wolves recognize a mate by scent or sparks",
      "What happens when mates scent each other"
    ],
    "next": [
      "mate_recognition",
      "first_wolf",
      "consent"
    ]
  },
  {
    "id": "bond_completion",
    "group": "bonds",
    "question": "How is a mate bond completed?",
    "answer": "Marking is important to Bridgit's mate-bond rules: mates mark each other, the marks are unique and the bond deepens. Other fictional worlds may add different rituals or requirements. I won't prescribe a universal sequence of every private detail; the characters' willingness matters, and the particular story provides the context.",
    "aliases": [
      "What does completing the mate bond mean",
      "What is marking and mating",
      "How do werewolves complete a bond",
      "Is marking the same as completing the mate bond",
      "Does completing a bond require a ritual",
      "Can both mates mark each other"
    ],
    "next": [
      "mark",
      "bond_feeling",
      "consent"
    ]
  },
  {
    "id": "marking_pressure",
    "group": "bonds",
    "question": "Why does an inner wolf want to mark its mate?",
    "answer": "In Bridgit's shared rules the inner wolf often wants to mark the mate, while the human may choose to wait out of fear, caution or other concerns. The human and wolf are separate characters who can disagree. That creates tension without making a supernatural pull a substitute for the characters' choices.",
    "aliases": [
      "Why do wolves push to mark",
      "Can the human hold back from marking",
      "What if one mate is not ready",
      "Can a werewolf wait to mark their mate",
      "Do wolves want to claim a mate"
    ],
    "next": [
      "inner_wolf",
      "consent",
      "bond_completion"
    ]
  },
  {
    "id": "mate_emotions",
    "group": "bonds",
    "question": "What can mates feel through a completed bond?",
    "answer": "Bridgit's shared rules make marking deepen a bond so each mate can feel the other's presence and emotions, rather than unlimited access to thoughts. The bond can also carry feelings from the other wolf. Certain stories establish additional limits, including when communication is possible. A pack mindlink is a separate concept.",
    "aliases": [
      "What does the bond carry",
      "Can mates feel each other when apart",
      "Can a mate sense another mate's distress",
      "Can a mate feel their partner's wolf",
      "Does the mate bond carry emotions or thoughts",
      "Can mates feel the other wolf"
    ],
    "next": [
      "bond_feeling",
      "bond_betrayal",
      "pack_link"
    ]
  },
  {
    "id": "bond_betrayal",
    "group": "bonds",
    "question": "Can a bonded mate feel infidelity?",
    "answer": "In Bridgit's shared mate-bond rules, a bonded mate can feel through the connection if the other is unfaithful. A bond that has not been completely rejected can continue to carry painful awareness. Those are supernatural fictional mechanics, not claims about real relationships, and I will not reveal which characters experience them.",
    "aliases": [
      "Can werewolves feel when their mate cheats",
      "Does a mate know when the other is unfaithful",
      "Can a mate bond carry betrayal",
      "What happens if a marked mate is unfaithful",
      "Can a wolf feel its mate with someone else"
    ],
    "next": [
      "rejection_incomplete",
      "mate_emotions",
      "consent"
    ]
  },
  {
    "id": "cross_pack",
    "group": "bonds",
    "question": "What happens if fated mates are from rival packs?",
    "answer": "A mate bond across pack lines can create emotional and political conflict around loyalty, territory, alliances or status. The mechanics of the supernatural connection and the way leaders respond are different questions. Bridgit's stories explore such tensions without establishing one mandatory response across every pack.",
    "aliases": [
      "Can mates belong to different packs",
      "Can an Alpha mate with someone from a rival pack",
      "What are cross pack mates",
      "Can a rogue be an Alpha's mate",
      "What is forbidden romance between packs",
      "Do fated mates have to come from the same pack"
    ],
    "next": [
      "mating_law",
      "human_mate",
      "duty_desire"
    ]
  },
  {
    "id": "duty_desire",
    "group": "bonds",
    "question": "What is the conflict between pack duty and a mate bond?",
    "answer": "That conflict is one of werewolf romance's strongest storytelling devices: a leader may feel obligations to family, traditions and alliances at the same time as a fated pull toward a partner. Choices have consequences, and the bond doesn't make political or emotional problems disappear. The characters must still decide how they act.",
    "aliases": [
      "Why might an Alpha resist a fated mate",
      "Can pack duty conflict with love",
      "Why do elders object to a mate",
      "Can an Alpha choose alliances over their mate",
      "What if a fated mate doesn't fit a pack's traditions"
    ],
    "next": [
      "cross_pack",
      "rejection_motives",
      "consent"
    ]
  },
  {
    "id": "rejection_motives",
    "group": "rejection",
    "question": "Why might a werewolf reject a fated mate?",
    "answer": "Werewolf romances may depict rejection because of prejudice, rival-pack loyalties, another attachment, fear, pressure from leadership or a decision made to protect someone. A supernatural match doesn't eliminate a person's agency. In Bridgit's books the consequences are serious, and the specific character's reasons belong to that story.",
    "aliases": [
      "Why do mates reject each other",
      "Why would an Alpha reject their mate",
      "What causes mate rejection",
      "What reasons are there for a rejected mate",
      "Why do fated mates reject their partners"
    ],
    "next": [
      "rejection",
      "rejection_ritual",
      "duty_desire"
    ]
  },
  {
    "id": "rejection_ritual",
    "group": "rejection",
    "question": "How does a werewolf formally reject their mate?",
    "answer": "In Bridgit's shared rules rejection is an explicit act spoken face to face. A letter or a message cannot sever the bond. Other authors may invent specific wording, but I will not assign one compulsory formula where Bridgit has not established one. Both sides must complete the rejection before the connection fully ends.",
    "aliases": [
      "What are the words for mate rejection",
      "What is the rejection ritual",
      "Does a rejection have to be spoken",
      "Can a letter reject a mate",
      "Can a text message reject a mate",
      "Can a werewolf reject their mate in writing",
      "How do you reject a mate in fiction"
    ],
    "next": [
      "rejection_incomplete",
      "rejection_final",
      "rejection_pain"
    ]
  },
  {
    "id": "rejection_incomplete",
    "group": "rejection",
    "question": "What if only one mate rejects the bond?",
    "answer": "In Bridgit's shared rules, if only one mate formally rejects a completed bond, the other remains bonded until they complete the rejection from their side. They may still feel painful awareness through that incomplete severing. It is not simply an ordinary breakup, and I will not give away any particular couple's outcome.",
    "aliases": [
      "Does rejection have to be mutual",
      "Does rejection need to be accepted",
      "What happens when one mate refuses to accept rejection",
      "Can a one sided rejection break the bond",
      "Are they still mates after one rejects the other",
      "What if the other mate doesn't reject back"
    ],
    "next": [
      "rejection_pain",
      "rejection_final",
      "bond_betrayal"
    ]
  },
  {
    "id": "rejection_pain",
    "group": "rejection",
    "question": "What happens when a completed mate bond is rejected?",
    "answer": "Bridgit's shared canon shows that when one mate severs a completed connection, the rejected mate can become physically ill and the wolf may withdraw into silence. When the second mate completes the formal rejection, the final severing causes pain to both. These are fictional supernatural effects, not medical advice or a description of actual breakups.",
    "aliases": [
      "Does rejection hurt werewolves",
      "What does mate rejection feel like",
      "What is the physical effect of a rejected mate bond",
      "Why do wolves become ill after rejection",
      "Can bond rejection cause pain",
      "Does breaking a completed bond affect both mates"
    ],
    "next": [
      "rejection_wolf",
      "rejection_recovery",
      "rejection_final"
    ]
  },
  {
    "id": "rejection_wolf",
    "group": "rejection",
    "question": "What happens to the inner wolf after rejection?",
    "answer": "In Bridgit's canon the rejected wolf may become silent or withdraw in grief. It can ask its human to finish the formal rejection. The human body may recover before the wolf, but the wolf cannot finally heal while still bonded; after the severing is complete it may recover faster than its human. I won't assign identical reactions to every character.",
    "aliases": [
      "Can an inner wolf disappear after rejection",
      "Can the wolf go silent",
      "Why does the wolf grieve after mate rejection",
      "Can the wolf ask its human to reject the mate",
      "Can a wolf heal before its human",
      "What happens to a wolf with a broken mate bond"
    ],
    "next": [
      "rejection_recovery",
      "rejection_incomplete",
      "second_chance"
    ]
  },
  {
    "id": "rejection_final",
    "group": "rejection",
    "question": "What happens when both mates complete a rejection?",
    "answer": "In Bridgit's shared rules the second mate completes the severing from their side. The final break hurts both mates, the mark fades and the wolf is finally able to heal. An incomplete rejection is a different condition from a fully severed bond. Reconciliation, recovery or a new relationship depends on the story.",
    "aliases": [
      "What happens when a rejected mate accepts the rejection",
      "When is rejection final",
      "When does a broken bond end",
      "What happens after both reject",
      "Does final rejection hurt both mates",
      "Can both sides sever a mate bond"
    ],
    "next": [
      "mark_fade",
      "rejection_recovery",
      "second_chance"
    ]
  },
  {
    "id": "rejection_recovery",
    "group": "rejection",
    "question": "How do werewolves recover from rejection?",
    "answer": "In Bridgit's canon physical recovery and the inner wolf's emotional recovery do not necessarily happen together. Full rejection allows the wolf to begin healing; there is no universal recovery timetable. Romance authors may explore grief, renewed trust, independence or second chances. A new bond does not erase the earlier experience.",
    "aliases": [
      "Can a rejected wolf recover",
      "How does a broken mate bond heal",
      "How long does a rejected mate take to heal",
      "Can a rejected mate find happiness again",
      "What happens after the bond is broken",
      "Can a wolf heal from rejection"
    ],
    "next": [
      "rejection_wolf",
      "second_chance",
      "rejection_arcs"
    ]
  },
  {
    "id": "rejection_arcs",
    "group": "rejection",
    "question": "What are the common stories after a rejected mate bond?",
    "answer": "Modern romance often explores renewed trust after regret, the rejected character finding their own strength, or a new connection after healing. Some stories choose reconciliation; others choose independence or a second-chance mate. None of those outcomes is guaranteed, and a character's growth matters more than an automatic revenge or reunion.",
    "aliases": [
      "What is a grovel arc",
      "What is a rejected mate revenge arc",
      "Why do rejectors regret rejecting mates",
      "Can rejected mates become powerful",
      "What happens to the rejector in werewolf romance",
      "What is a rejected mate trope"
    ],
    "next": [
      "second_chance",
      "rejection_recovery",
      "chosen_mate"
    ]
  },
  {
    "id": "second_paths",
    "group": "secondchances",
    "question": "How can a werewolf receive a second-chance mate?",
    "answer": "In Bridgit's shared rules second-chance mates are always possible across the books. Loss or a completed rejection may form part of the story's history, but a new bond does not erase or betray the first. Other authors allow a chosen partner rather than another fated connection. There is no guaranteed timetable for a second chance.",
    "aliases": [
      "How do second chance mates happen",
      "Can a widow have a second mate",
      "Can a rejected mate get another mate",
      "Can fate give a wolf another partner",
      "Can the Moon Goddess grant another bond",
      "Does a new mate replace the first"
    ],
    "next": [
      "second_chance",
      "widowed_mate",
      "chosen_mate"
    ]
  },
  {
    "id": "widowed_mate",
    "group": "secondchances",
    "question": "What happens when a werewolf loses their mate?",
    "answer": "In Bridgit's books losing a mate can devastate both the human and the inner wolf. Healing takes time, and losing one bond does not prevent another; second-chance mates are always possible. Loving again does not undo the first relationship. I won't spoil the individual stories.",
    "aliases": [
      "What is a widowed mate",
      "Can a werewolf survive losing a mate",
      "How does a wolf react when their mate dies",
      "Does the wolf grieve when a mate dies",
      "Can a widow find a fated mate again"
    ],
    "next": [
      "second_chance",
      "second_paths",
      "second_emotions"
    ]
  },
  {
    "id": "chosen_mate",
    "group": "secondchances",
    "question": "What is the difference between a chosen mate and a fated mate?",
    "answer": "In romance fiction a fated mate is recognized through a supernatural connection, while a chosen mate usually describes a partnership formed by personal choice. Authors decide whether a chosen partner gains similar supernatural abilities. Bridgit's common rules allow genuine second-chance fated mates; I won't assume every chosen relationship has the same mechanics.",
    "aliases": [
      "What is a chosen mate",
      "Can a werewolf choose their mate",
      "Can a werewolf love someone other than their fated mate",
      "Are chosen mates the same as second chance mates",
      "Does a chosen mate have the same bond"
    ],
    "next": [
      "consent",
      "second_paths",
      "mate_bond"
    ]
  },
  {
    "id": "second_emotions",
    "group": "secondchances",
    "question": "Does a second-chance mate bond feel different?",
    "answer": "Some romance writers contrast an intense first connection with a quieter or more mature second relationship. That is a narrative possibility, not a universal supernatural rule. Bridgit's canon explicitly says the second bond does not erase or betray the first; the characters' history and choices determine their experience.",
    "aliases": [
      "Is a second mate weaker than the first",
      "Is a second chance bond calmer",
      "Does a second bond erase the first",
      "Does a wolf have to forget their first mate",
      "Can a wolf love two mates at different points in life"
    ],
    "next": [
      "second_chance",
      "widowed_mate",
      "second_politics"
    ]
  },
  {
    "id": "second_politics",
    "group": "secondchances",
    "question": "Can second-chance mates cause problems within a pack?",
    "answer": "A second partner may challenge family expectations, past alliances, inherited status or attachment to a former leader. Authors use these disagreements to explore loyalty and grief. Bridgit has not made second-chance bonds universally forbidden or second-class, and the individual pack and story decide the consequences.",
    "aliases": [
      "Why would elders object to a second mate",
      "What if an Alpha's second mate is human",
      "Why do packs resist second chance mates",
      "Can a second mate cause conflict between packs"
    ],
    "next": [
      "cross_pack",
      "second_emotions",
      "second_chance"
    ]
  }
];
    var byId=Object.create(null), index=Object.create(null);
    function norm(value) {
      return String(value).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
        .replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
    }
    function keyify(value){
      return norm(value).replace(/^(?:alpha )?milo(?: |$)/,'')
        .replace(/ (?:alpha )?milo$/,'').replace(/^please /,'')
        .replace(/ please$/,'').trim();
    }
    entries.forEach(function(e){
      byId[e.id]=e;
      [e.question].concat(e.aliases).forEach(function(q){index[norm(q)]=e.id;});
    });
    var last=null, seen=[];
    var labels={net:'the affair and the net',love:'love and war',rome:'Roman mythology',typhon:'Typhon and Zeus',twins:'Phobos and Deimos',duality:'mythological contrasts'};
    Object.assign(labels,{"goddess": "the Moon Goddess", "folklore": "werewolf folklore and romance", "governance": "pack leadership and hierarchy", "packlife": "daily life inside packs", "packlaw": "fictional pack laws", "rogues": "rogue wolves", "transformation": "werewolf transformation and the inner wolf", "bonds": "mate bonds", "rejection": "mate rejection", "secondchances": "second-chance mates"});
    // Curated short follow-ups apply only within the active subject.
    var follows={
      net:{'who told him':'net_tip','who saw them':'net_tip','who found out':'net_tip','who told vulcan':'net_tip','what was it made of':'net_trap','how did he make it':'net_trap','how did he catch them':'net_trap','who saw them caught':'net_humiliation','who laughed':'net_humiliation','who helped them':'net_release','who freed them':'net_release','how did they escape':'net_release','where did they go':'net_after','what happened after that':'net_after','what happened after they escaped':'net_after','what about their children':'twins','did they have children':'twins','who were their children':'twins','what about the roman version':'net_roman'},
      love:{'who was their daughter':'harmonia','what about their daughter':'harmonia','who were their children':'twins','what about their children':'twins','were her powers warlike':'aphrodite_areia','what about rome':'roman_ancestry'},
      rome:{'and in greek mythology':'mars_ares','who were the twins':'romulus','who was their mother':'romulus','who was her son':'aeneas','what about the paintings':'net_art','what about the statues':'roman_art'},
      typhon:{'who were his parents':'typhon_origin','who was his mother':'typhon_origin','who was his father':'typhon_origin','why was he born':'typhon_origin','what did he look like':'typhon_appearance','how big was he':'typhon_appearance','how many heads':'typhon_appearance','how did zeus win':'typhon_end','how did zeus lose':'typhon_apollodorus','how was zeus rescued':'typhon_rescue','who rescued him':'typhon_rescue','who saved him':'typhon_rescue','where was he imprisoned':'typhon_end','where did zeus put him':'typhon_end','what about his children':'typhon_children','who were his children':'typhon_children','who was his mate':'typhon_children','what about the twins':'typhon_nonnus','what about the other version':'typhon_apollodorus','what is the other version':'typhon_apollodorus','what does hesiod say':'typhon_hesiod','what does apollodorus say':'typhon_apollodorus'},
      twins:{'what are their powers':'twins_difference','what is the difference':'twins_difference','what is the difference between them':'twins_difference','who are their parents':'twins','who is their father':'twins','who is their mother':'twins','what about their sister':'harmonia','who is their sister':'harmonia','did they have a sister':'harmonia','what did they do':'twins_roles','what did they do in battle':'twins_roles','what about their roman names':'twins_roman','what about the moons':'twins_moons','what about typhon':'typhon_nonnus','what about the book':'twins_bloodlines','what about blood lines':'twins_bloodlines'},
      duality:{'give me another example':'apollonian','what about sky and earth':'gaia_ouranos','what about night and day':'light_dark','what about egypt':'horus_seth','what about persia':'persian_duality','what about shiva and shakti':'shiva_shakti'}
    };
    Object.assign(follows,{"goddess": {"is she artemis": "goddess_name", "is she diana": "goddess_name", "does she make wolves": "goddess_creation", "did she create them": "goddess_creation", "did she create werewolves": "goddess_creation", "is she the creator of all wolves": "goddess_creation", "did she create the packs": "goddess_creation", "what is her gift": "goddess_powers", "can she choose the wrong mate": "goddess_mistakes", "is she always right": "goddess_mistakes", "can she control mate bonds": "goddess_powers", "can she decide who mates with whom": "goddess_powers", "what about second chances": "second_chance"}, "folklore": {"what about lycaon": "lycaon_story", "what about medieval stories": "bisclavret", "what about plato": "soulmate_roots", "what about modern fiction": "romance_lore", "what about real wolves": "real_wolves"}, "governance": {"who is in charge": "alpha", "who is second in command": "beta", "what about the beta": "beta", "what about the luna": "luna", "what about gamma": "gamma", "what about delta": "delta", "what about omega": "omega", "what about the elders": "elders", "what about warriors": "warrior", "can they challenge him": "alpha_challenge", "how is the next one chosen": "leadership_models", "what about the king": "king", "what about female leaders": "alpha_female", "what about pack law": "pack_law"}, "packlife": {"what about a pack link": "pack_link", "how do they communicate": "pack_link", "how do they join": "joining_pack", "what about their jobs": "members", "where do they live": "packhouse", "what about their borders": "border", "what about people": "human_cover"}, "packlaw": {"what about trespassers": "territory_law", "what about secrecy": "secrecy", "what about betrayal": "kin_law", "what happens if they break it": "justice", "who decides": "justice", "what about banishment": "rogue_exiles", "can they challenge the alpha": "alpha_challenge", "what about neutral territory": "sanctuary", "what about mates": "mating_law", "what about councils": "council_variations"}, "rogues": {"are they dangerous": "rogue_feral", "do they go feral": "rogue_feral", "can they be good": "rogue_wanderers", "why do they leave": "rogue_types", "can they rejoin": "joining_pack", "can they have mates": "rogue_pack_bond", "what happens to their bond": "rogue_pack_bond", "what about real wolves": "rogue_dispersal", "what about exile": "rogue_exiles"}, "transformation": {"what about marking": "mark", "at what age": "first_wolf", "how old are they": "first_wolf", "when do they get their wolf": "first_wolf", "what about the full moon": "fullmoon", "what about silver": "silver", "can they talk to their wolf": "wolf_talk", "can they disagree": "inner_wolf", "what about their clothes": "forms", "what about healing": "shift_limits", "can they control it": "shifting"}, "bonds": {"what happens at eighteen": "first_wolf", "how does the wolf know": "mate_recognition", "how do they recognize each other": "mate_recognition", "what about scent": "sensory_recognition", "at what age": "first_wolf", "how is it completed": "bond_completion", "what about marking": "mark", "what does it look like": "mark", "what about their feelings": "bond_feeling", "can they read minds": "bond_feeling", "can they feel each other": "mate_emotions", "what if they cheat": "bond_betrayal", "what if one is human": "human_mate", "what if they are rivals": "cross_pack", "can they refuse": "consent", "what about rejection": "rejection", "what about second chances": "second_chance"}, "rejection": {"why would they do that": "rejection_motives", "what words do they use": "rejection_ritual", "does it have to be in person": "rejection_ritual", "can they do it by letter": "rejection_ritual", "what if only one rejects": "rejection_incomplete", "what if the other refuses": "rejection_incomplete", "does it hurt": "rejection_pain", "what about the wolf": "rejection_wolf", "can the mark fade": "mark_fade", "what about the mark": "mark_fade", "what if both reject": "rejection_final", "can they heal": "rejection_recovery", "can they get another mate": "second_chance", "what about second chances": "second_chance", "what happens afterward": "rejection_arcs"}, "secondchances": {"what if the first one died": "widowed_mate", "what if the first rejected them": "second_paths", "does it feel different": "second_emotions", "is it weaker": "second_emotions", "can they choose someone": "chosen_mate", "what about the pack": "second_politics", "does it erase the first": "second_emotions", "how does it happen": "second_paths"}});
    // Context-specific ambiguity: distinguish Zeus's detention from Typhon's.
    var byLast={
      typhon_apollodorus:{'where was he imprisoned':'typhon_rescue','what happened next':'typhon_rescue'},
      typhon_rescue:{'what happened next':'typhon_end'},
      typhon_hesiod:{'what about the other version':'typhon_apollodorus','what is the other version':'typhon_apollodorus'},
      typhon_end:{'what happened next':'typhon_storms','where was he imprisoned':'typhon_end'},
      net:{'what happened next':'net_trap'},
      net_tip:{'what happened next':'net_trap'},
      net_trap:{'what happened next':'net_humiliation'},
      net_humiliation:{'what happened next':'net_release'},
      net_release:{'what happened next':'net_after'},
      twins:{'what happened next':'twins_roles'},
      twins_roles:{'what happened next':'typhon_nonnus'}
    };
    Object.assign(byLast,{"pack_hierarchy": {"what comes next": "beta", "what about the next rank": "beta", "who comes after the alpha": "beta"}, "alpha": {"what about the second in command": "beta", "who comes next": "beta"}, "beta": {"what comes next": "gamma", "who comes next": "gamma"}, "goddess_creation": {"then what does she do": "goddess_powers"}, "mate_bond": {"what happens next": "mate_recognition"}, "mate_recognition": {"what happens next": "bond_completion"}, "sensory_recognition": {"what happens next": "bond_completion"}, "bond_completion": {"what happens next": "bond_feeling"}, "rejection": {"what happens next": "rejection_ritual"}, "rejection_ritual": {"what happens next": "rejection_incomplete"}, "rejection_incomplete": {"what happens next": "rejection_final"}, "rejection_final": {"what happens next": "rejection_recovery"}, "rejection_pain": {"what happens next": "rejection_wolf"}, "rejection_recovery": {"what happens next": "second_chance"}, "second_chance": {"what happens next": "second_paths"}});
    function options(e){return e.next.slice(0,2).map(function(id){return byId[id].question;});}
    function makeAnswer(id) {
      var e=byId[id]; if(!e)return null;
      last=id; if(seen.indexOf(id)<0)seen.push(id);
      return {id:id,text:e.answer,buttons:options(e)};
    }
    function answer(value){
      var t=keyify(value); if(!t)return null;
      if(index[t])return makeAnswer(index[t]);
      var e=last && byId[last]; if(!e)return null;
      var group=follows[e.group] || {}, specific=byLast[e.id] || {};
      if(Object.prototype.hasOwnProperty.call(specific,t))return makeAnswer(specific[t]);
      if(Object.prototype.hasOwnProperty.call(group,t))return makeAnswer(group[t]);
      if(/^(?:tell me more|go on|continue|and then|then what|what else|what happened next|what next|more please|more about that|can you elaborate|elaborate)$/.test(t)){
        var next=e.next.filter(function(id){return seen.indexOf(id)<0;})[0];
        if(next)return makeAnswer(next);
        // Avoid endless repetition after all nearby details have been covered.
        return {id:e.id,text:"We've covered those connected details. Which part of "+labels[e.group]+" would you like to explore further?",buttons:options(e)};
      }
      if(/^(?:why|how|who|what about him|what about her|what happened to him|what happened to her|what about them|how so|really|what do you mean)$/.test(t)){
        return {id:e.id,text:"Which part of "+labels[e.group]+" do you mean? I can explain one detail at a time.",buttons:options(e)};
      }
      return null; // Important: do not capture unrelated subjects or guess with broad keywords.
    }
    function reset(){last=null;seen=[];}
    function snapshot(){return {last:last,seen:seen.slice(0,entries.length)};}
    function restore(saved){
      reset();
      if(!saved || !Object.prototype.hasOwnProperty.call(byId,saved.last))return;
      last=saved.last;
      seen=Array.isArray(saved.seen)?saved.seen.filter(function(id){return typeof id==='string'&&Object.prototype.hasOwnProperty.call(byId,id);}).slice(0,entries.length):[];
    }
    function resume(){if(!last)return null;var e=byId[last];return {text:"We were discussing "+labels[e.group]+". Which part would you like to continue?",buttons:options(e)};}
    return {answer:answer,reset:reset,snapshot:snapshot,restore:restore,resume:resume,hasQuestion:function(value){return Object.prototype.hasOwnProperty.call(index,keyify(value));}};
  }
  root.createAlphaMiloLore=createAlphaMiloLore;
  root.createAlphaMiloMythology=createAlphaMiloLore;
  if(typeof module==='object' && module.exports)module.exports=createAlphaMiloLore;
})(typeof window==='object'?window:globalThis);

/* ===== Alpha Milo widget ===== */
/*
 * Alpha Milo Personal Assistant - website chat widget
 * Add to books.html just before </body>:
 *   <script src="alpha-milo-widget.js" defer></script>
 *
 * Rebuilt Dec 18, 2026: Milo now answers from the website's own book info, right in the browser.
 * V4.1 candidate (Dec 22): name-aware follow-ups and same-tab conversation continuity. V4: V3 conversation and catalog plus recovered Oct 29 privacy, scope, link and promotion rules. No API or Make.
 * To teach Milo something new, edit the BOOKS list or the answer() function below.
 * Self-contained: injects its own styles and does not touch existing page scripts.
 */
(function () {
  "use strict";

  var MAX_LEN = 500;
  var APPROVED_HOST = "bridgitmckinney.github.io";
  var APPROVED_PATHS = ["/", "/index.html", "/books.html", "/stores.html", "/month.html", "/join.html", "/read.html", "/review.html", "/contact.html", "/about.html", "/orders.html"];
  if (window.__alphaMiloLoaded) return;
  window.__alphaMiloLoaded = true;
  // ---- AI brain (Make + Claude), Dec 22, 2026. Public values only; no secrets live in this file. ----
  var USE_AI = true;           // set to false to run Milo on the built-in script only
  var WEBHOOK_URL = "https://hook.us2.make.com/o9sypn6p11vmcdlhbxfgqsin35ltt7wh";
  var TURNSTILE_SITE_KEY = "0x4AAAAAAFppjoSBmZVsk7Gy";   // Cloudflare SITE key (public by design)
  var AI_TIMEOUT_MS = 30000;   // after this, the built-in script answers instead
  var MIN_GAP_MS = 1500, lastSent = 0;
  var SKEY = "alphaMiloChatId";
  function newId() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
    catch (e) { return String(Date.now()) + Math.random().toString(36).slice(2); }
  }
  // A random id for this browser tab's chat only (sessionStorage), so the AI remembers the conversation.
  function getSession() {
    try { var v = sessionStorage.getItem(SKEY); if (!v) { v = newId(); sessionStorage.setItem(SKEY, v); } return v; }
    catch (e) { return window.__miloChatId || (window.__miloChatId = newId()); }
  }
  function resetSession() {
    try { localStorage.removeItem("alphaMiloSession"); } catch (e) {}
    try { sessionStorage.removeItem(SKEY); } catch (e) {}
    window.__miloChatId = null;
  }
  try { localStorage.removeItem("alphaMiloSession"); } catch (e) {}
  function approvedLink(value) {
    try {
      var u = new URL(value);
      return u.protocol === "https:" && u.hostname === APPROVED_HOST &&
        !u.username && !u.password && !u.port && APPROVED_PATHS.indexOf(u.pathname) !== -1;
    } catch(e) { return false; }
  }

  var css = "\
#milo-btn{position:fixed;right:20px;bottom:20px;z-index:99998;width:60px;height:60px;border-radius:50%;border:0;background:#4a2c6d;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}\
#milo-panel{position:fixed;right:20px;bottom:90px;z-index:99999;width:360px;max-width:calc(100vw - 24px);height:500px;max-height:calc(100vh - 110px);background:#fff;color:#222;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;font:15px/1.4 system-ui,Segoe UI,Arial,sans-serif}\
#milo-panel.open{display:flex}\
#milo-head{background:#4a2c6d;color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center}\
#milo-head b{font-size:16px}\
#milo-head button{background:none;border:0;color:#fff;cursor:pointer;font-size:13px;margin-left:10px;text-decoration:underline}\
#milo-log{flex:1;overflow-y:auto;padding:12px;background:#f6f3fa}\
.milo-m{max-width:85%;margin:6px 0;padding:8px 11px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word}\
.milo-u{background:#4a2c6d;color:#fff;margin-left:auto;border-bottom-right-radius:3px}\
.milo-a{background:#fff;border:1px solid #ddd5e8;border-bottom-left-radius:3px}\
.milo-a a{color:#4a2c6d;text-decoration:underline}\
#milo-foot{border-top:1px solid #ddd;padding:8px;display:flex;gap:6px;background:#fff}\
#milo-in{flex:1;border:1px solid #bbb;border-radius:8px;padding:8px;font:inherit}\
#milo-send{border:0;background:#4a2c6d;color:#fff;border-radius:8px;padding:0 14px;cursor:pointer}\
#milo-send:disabled{opacity:.5;cursor:default}\
#milo-note{font-size:11px;color:#666;text-align:center;padding:2px 6px 6px;background:#fff}\
#milo-in{font-size:16px}\
.milo-chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}\
.milo-chips button{border:1px solid #4a2c6d;background:#fff;color:#4a2c6d;border-radius:16px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer}\
@media (max-width:600px){#milo-btn{right:14px;bottom:14px}#milo-panel{left:0;right:0;top:0;bottom:0;width:100%;max-width:none;height:100%;height:100dvh;max-height:none;border-radius:0}body:has(#milo-panel.open) #milo-btn{display:none}#milo-head button{font-size:15px;padding:6px 4px}#milo-send{padding:0 18px;font-size:16px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.id = "milo-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Chat with Alpha Milo");
  btn.textContent = "\uD83D\uDC3A";

  var panel = document.createElement("div");
  panel.id = "milo-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Alpha Milo chat");
  panel.innerHTML =
    '<div id="milo-head"><b>Alpha Milo</b><span><button type="button" id="milo-new">New chat</button><button type="button" id="milo-x" aria-label="Close">Close</button></span></div>' +
    '<div id="milo-log" aria-live="polite"></div>' +
    '<div id="milo-foot"><input id="milo-in" type="text" maxlength="' + MAX_LEN + '" aria-label="Message Alpha Milo" placeholder="Ask about the books..." autocomplete="off"><button id="milo-send" type="button">Send</button></div>' +
    '<div id="milo-note">Milo is a programmed book guide. Please do not enter private, account or payment details.</div>';
  document.body.appendChild(btn); document.body.appendChild(panel);

  var log = panel.querySelector("#milo-log");
  var input = panel.querySelector("#milo-in");
  var send = panel.querySelector("#milo-send");
  var busy = false;

  // Safe rendering: text nodes only; URLs become links only for allowed hosts.
  function renderSafe(el, text) {
    var re = /https:\/\/[^\s<>"')]+/g, last = 0, m;
    while ((m = re.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var url = m[0].replace(/[.,;!?]+$/, ""), host = "";
      try { host = new URL(url).hostname; } catch (e) {}
      if (approvedLink(url)) {
        var a = document.createElement("a");
        a.href = url; a.textContent = url; a.target = "_blank"; a.rel = "noopener noreferrer";
        el.appendChild(a);
      } else { el.appendChild(document.createTextNode("[unapproved link omitted]")); }
      last = m.index + url.length; re.lastIndex = last;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }
  function add(role, text) {
    var d = document.createElement("div");
    d.className = "milo-m " + (role === "user" ? "milo-u" : "milo-a");
    if (role === "user") d.textContent = text; else renderSafe(d, text);
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  // 20 greetings, shown instantly (no AI call). A different one is picked each new conversation.
  var GREETINGS = [
    "Hello, I'm Alpha Milo, the Moon Goddess's overworked and traumatized assistant. How can I help you today? Are you looking for emotional annihilation, or something else?",
    "Oh, wonderful. Another visitor. Don't misunderstand me, I'm delighted. Absolutely thrilled. I was just enjoying my first three seconds of peace in five years. Anyway, welcome. Looking for a good book?",
    "Welcome! I'm Alpha Milo. If you're here to complain about the Moon Goddess, please contact HR at 1-800-WHO-CARES. I've been calling for five years. Nobody answers.",
    "Before we begin, I need to ask you something. Did the Moon Goddess send you? Last time someone came to check on me, I received another stack of paperwork.",
    "Well, hello there. The Moon Goddess has assigned me the Send button, a newsletter, and a suspiciously long reading list. What sort of book can I help you find?",
    "Welcome to Bridgit McKinney's little corner of literary destruction. I'm Alpha Milo, your emotionally unavailable tour guide. Would you prefer a dangerously possessive Alpha or a Greek god with unresolved issues?",
    "HELLO, WONDERFUL HUMAN! It's a beautiful day! The birds are singing, the sun is shining, and the Moon Goddess hasn't threatened me once! Actually... that last part concerns me. Anyway, what can I help you find?",
    "Welcome! Quick question. Do you know anything about raising fourteen children from three litters? No? Excellent. Neither do I. But I can recommend a book!",
    "Ah, a visitor. At last, someone to witness my suffering. I'm Alpha Milo, former master of my own destiny, current prisoner of the Moon Goddess's employment policies. What brings you into my misery?",
    "Hello! I'm Alpha Milo, and today I've decided I'm not taking orders from the Moon Goddess. I'm an independent Alpha. A free spirit. A powerful... oh, hang on, she's calling. Yes, Your Majesty? Coming!",
    "Welcome, welcome! I'm Alpha Milo. Happily married, in case anyone is keeping track, with fourteen children from three litters, and I swear I blame the Moon Goddess for every one of them. Now, what can I help you find?",
    "Hello, human. I've been thinking. I'm an AI Alpha. I have artificial intelligence, supernatural responsibilities, and a never-ending newsletter. Yet somehow I still can't figure out how to request a vacation. Anyway, books?",
    "GOOD MORNING! Or afternoon. Or whatever time it is in your mortal realm. I'm in an excellent mood today. No cosmic disasters, no screaming gods, no surprise offspring. Something terrible is definitely coming.",
    "Thank you for contacting Alpha Milo's Emotional Support and Book Recommendation Department. Your happiness is important to us. Mine, apparently, is not. Please describe your literary emergency.",
    "Welcome! Before we get started, a friendly warning: Never make a bargain with the Moon Goddess. I asked for a day off once. She put me in charge of the Complaint Department. I am still reviewing the appointment letter.",
    "Well, look what the moon dragged in. I'm Alpha Milo. Handsome, intelligent, charming, and tragically underappreciated. The Moon Goddess says I have an attitude problem. I say she has a management problem. What brings you here?",
    "Hello! Are you recovering from your last fictional boyfriend, or looking for another one to ruin your standards? Either way, welcome. I'm Alpha Milo, and I specialize in terrible emotional decisions involving excellent books.",
    "Welcome! Before we discuss books, would you mind signing my petition for better working conditions? I'm requesting two days off, emotional support, and someone to explain why an AI Alpha needs a babysitter.",
    "Have you ever wondered why the Moon Goddess controls destiny but can't organize a staff meeting? No? Just me, then. Welcome! I'm Alpha Milo. Tell me what sort of literary trouble you're looking for.",
    "Oh, hello there! I'm glad you stopped by. Really. It's nice having someone to talk to who isn't threatening divine punishment. I'm Milo. Tell me what you love to read, and I'll find you something wonderful. Probably devastating, but wonderful."
  ];
  var lastGreet = -1;
  try { var lg = parseInt(localStorage.getItem("alphaMiloLastGreet"), 10); if (lg >= 0 && lg < 20) lastGreet = lg; } catch (e) {}
  function greet() {
    var i;
    do { i = Math.floor(Math.random() * GREETINGS.length); } while (i === lastGreet && GREETINGS.length > 1);
    lastGreet = i;
    try { localStorage.setItem("alphaMiloLastGreet", String(i)); } catch (e) {}
    ctx.greeted=true; storeContext();
    add("bot", GREETINGS[i]); chips();
  }

  // ---------- Milo's brain: answers straight from the website, no outside service, never goes down ----------
  var S = "https://bridgitmckinney.github.io/";
  var BOOKS = [
    { id: "second-chances", t: "Second Chances", g: "wolf funny", free: true,
      k: /second chance|cassidy|draven|iron fang|silver crest|produce aisle|sweatpants|lycan/,
      d: "a steamy, funny second-chance werewolf romance. Cassidy Blackwood's wolf finds her mate in the middle of the grocery store, so naturally she pulls his pants down. He's the future Lycan King. Her father promptly promises her to him. See the book page for current Apple Books and other listed store options." },
    { id: "the-alphas-brother", t: "The Alpha's Brother", g: "wolf", free: true, direct: true,
      k: /alpha'?s brother|ryder|arden|kira/,
      d: "Ryder Kane: prince of the wolves, country superstar, motorcycle, zero interest in a mate. Then his brother is poisoned and he must return to the mountain pack. His relationships with Arden and Kira Vane complicate his journey. See the book page for the published description and current availability." },
    { id: "rook", t: "Rook", g: "wolf", free: true, direct: true,
      k: /\brook\b|damien steel|bloodmoon|chloe/,
      d: "Damien Steel's first shift fails because the wolf inside him, Rook, is ancient, merciless and has no intention of obeying. Years of brutal training, war and loyalty forge them together. Then Chloe Carter walks in, and she's their mate." },
    { id: "where-the-wild-sky-breaks", t: "Where the Wild Sky Breaks", g: "western", free: true, direct: true,
      k: /wild sky|montana|caelon|shiloh|blue sky ranch|1889/,
      d: "a Montana romance, 1889. Caelon Caldwell comes home to Blue Sky Ranch six years too late, and Shiloh Dutton isn't the girl he left. A complete love story with a well-earned happily-ever-after." },
    { id: "a-wolf-remembers", t: "A Wolf Remembers", g: "wolf myth series", s: 1,
      k: /wolf remembers|wulfwyn|typhon|eadric|psyche/,
      d: "Pale Strand, book one. Wulfwyn starts asking why, and one question unravels a buried history big enough to shake the wolves and the gods themselves." },
    { id: "the-cost-of-love", t: "The Cost of Love", g: "wolf myth series", s: 2,
      k: /cost of love/,
      d: "Pale Strand, book two. The truth comes back, packs fracture, and a war is born from love instead of hatred." },
    { id: "the-great-war", t: "The Great War", g: "wolf myth series", s: 3, free: true,
      k: /great war/,
      d: "Pale Strand, book three. The wolf world is torn in two, and somewhere under a Roman fort, captured wolves are being stripped of their names and memories." },
    { id: "the-pale-strand-collectors-edition", t: "The Pale Strand: Collector's Edition", g: "wolf myth series",
      k: /collector|aftermath|hardcover|book four|book 4/,
      d: "all four Pale Strand books in one hardcover, with art. It's the ONLY place to read book four, The Aftermath." },
    { id: "even-gods-fall", t: "Even Gods Fall", g: "myth",
      k: /even gods fall|venus|\bares\b|aphrodite/,
      d: "a romance of the Greek gods. Venus spent two hundred years blaming Ares for the worst thing ever done to her. She was wrong. Now love and war have to stand on the same side." },
    { id: "blood-lines", t: "Blood Lines", g: "myth funny", free: true, direct: true,
      k: /blood ?lines|phobos|deimos|twins/,
      d: "a dark comedy of the Greek gods. Venus and Ares have twin boys, Panic and Terror, and Olympus becomes a daycare for two tiny disasters. Glitter brings the God of War to his knees. I relate." },
    { id: "the-blood-of-three-crowns", t: "The Blood of Three Crowns", g: "dragon", free: true, direct: true,
      k: /three crowns|vuk|elara|dragon|vampire/,
      d: "wolves, dragons and vampires. Vuk carries wolf AND dragon blood and has been hunted his whole life, until he lands bleeding in wolf territory at Elara's feet. A prophecy says their love will change every realm." }
  ];
  function link(b) { return S + "books.html#" + b.id; }
  function list(arr) { return arr.map(function (b) { return "\u2022 " + b.t + ": " + link(b); }).join("\n"); }
  function byGenre(g) { return BOOKS.filter(function (b) { return b.g.indexOf(g) !== -1; }); }
  function has(t, re) { return re.test(t); }
  var usedPhrases = Object.create(null);
  function pick(a) {
    var available = a.filter(function(v){return !usedPhrases[v];});
    if (!available.length) return "";
    var v = available[Math.floor(Math.random()*available.length)];
    usedPhrases[v]=true; return v;
  }

  var MENU = "Something went wrong. Try asking about a book, or visit "+S+"books.html";
  // Conversation state is tab-local. No chat messages, names or personal details are stored.
  var STATE_KEY = "alphaMiloContextV2";
  function freshContext() { return {book:null, choices:[], genre:null, pending:null, format:null, asked:0, greeted:false}; }
  var ctx = freshContext();
  // Combined mythology + werewolf lore (Nova, Dec 22). Local lookup only; guards always run first.
  var lore = null;
  try { lore = window.createAlphaMiloLore ? window.createAlphaMiloLore() : null; } catch(e) { lore = null; }
  var mythology = lore; // legacy name used by Nova's test harness
  try {
    var saved = JSON.parse(sessionStorage.getItem(STATE_KEY) || "null");
    if (saved && typeof saved === "object") {
      ctx.greeted = saved.greeted === true;
      ctx.asked = Number.isInteger(saved.asked) && saved.asked >= 0 ? Math.min(saved.asked, 10000) : 0;
      ctx.book = BOOKS.some(function(b){return b.id===saved.book;}) ? saved.book : null;
      ctx.choices = Array.isArray(saved.choices) ? saved.choices.filter(function(id){return BOOKS.some(function(b){return b.id===id;});}).slice(0,4) : [];
      ctx.genre = ["wolf","myth","dragon","western","funny"].indexOf(saved.genre)>=0 ? saved.genre : null;
      ctx.format = ["ebook","print"].indexOf(saved.format)>=0 ? saved.format : null;
      ctx.pending = ["recommend","choose","format","preview","retailer"].indexOf(saved.pending)>=0 ? saved.pending : null;
      if (lore && saved.mythology) { try { lore.restore(saved.mythology); } catch(e) {} }
    }
  } catch(e) {}
  function storeContext() {
    // Store only approved IDs, bounded numeric offsets, and flags, never conversation text.
    try {
      var out=Object.assign({},ctx), topic=social.topic, index=topic && social.last[topic];
      out.social={topic:topic, index:Number.isInteger(index)?index:null, step:social.step,
        active:!!social.scene, history:social.history.slice(0,30)};
      if (lore) { try { out.mythology = lore.snapshot(); } catch(e) {} }
      sessionStorage.setItem(STATE_KEY,JSON.stringify(out));
    } catch(e) {}
  }
  function clearContext() { ctx=freshContext(); usedPhrases=Object.create(null); refusedPhrases=Object.create(null); social={topic:null,scene:null,step:0,last:{},history:[]}; if(lore){try{lore.reset();}catch(e){}} try{sessionStorage.removeItem(STATE_KEY);}catch(e){} }
  function normalize(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();}
  function stripAddress(t) {
    // "Milo" as direct address is not an identity question. Keep references inside other phrases.
    return t.replace(/^(?:alpha )?milo(?: |$)/,"").replace(/ (?:alpha )?milo$/,"").trim();
  }
  function getBook(id){return BOOKS.filter(function(b){return b.id===id;})[0] || null;}
  function current(){return getBook(ctx.book);}
  function setBook(b){ctx.book=b.id;ctx.choices=[];ctx.pending=null;}
  function response(text,buttons){ctx.greeted=true; storeContext();return {text:text||"Let's talk about the books.",buttons:buttons||[]};}
  function bookButtons(){return ["Read free chapters","Where can I buy it?","Tell me about the characters","Recommend another book"];}
  function profile(b){
    var profiles={
      "second-chances":"Cassidy Blackwood is quick-witted and has a talent for finding trouble. Draven Stone is an Alpha and heir to the Lycan throne, who swore off love after losing his first mate. Their grocery-store encounter is not exactly a dignified introduction.",
      "the-alphas-brother":"Ryder Kane is a wolf prince and country music star. Arden Sterling is an accomplished warrior; Kira Vane is a singer. I will leave the rest of Ryder's romantic disasters for you to discover.",
      "rook":"Damien Steel shares his body with Rook, an ancient, fiercely independent wolf. Chloe Carter is determined to uncover Bloodmoon's secrets. Rook has opinions about everything. I sympathize.",
      "where-the-wild-sky-breaks":"Caelon Caldwell returns to Blue Sky Ranch in 1889. Shiloh Dutton is no longer the girl he left behind. They have six years of history to reckon with.",
      "a-wolf-remembers":"Wulfwyn asks a question that uncovers a hidden history of wolves and gods. I'll keep the revelations to myself, for once.",
      "the-cost-of-love":"This is the second Pale Strand book, where long-buried truths fracture the packs and love has consequences.",
      "the-great-war":"This is the third Pale Strand book: the wolf world is divided and captured wolves face a terrible threat.",
      "the-pale-strand-collectors-edition":"The complete four-book Pale Strand saga: A Wolf Remembers, The Cost of Love, The Great War, and The Aftermath.",
      "even-gods-fall":"Venus, the goddess of love, and Ares, the god of war, have two centuries of hurt and mistrust to overcome.",
      "blood-lines":"Phobos and Deimos are the twin sons of Venus and Ares, gods of Panic and Terror. As an exhausted father, I feel personally qualified to sympathize with Ares.",
      "the-blood-of-three-crowns":"Vuk carries both wolf and dragon blood. Elara finds him wounded in wolf territory, and their lives become tangled with a prophecy."
    };
    return profiles[b.id]||b.d;
  }
  function titleMatches(t){
    var exact=BOOKS.filter(function(b){return (" "+t+" ").indexOf(" "+normalize(b.t)+" ")!==-1;});
    if(exact.length)return exact;
    return BOOKS.filter(function(b){
      // Generic genre words must never be mistaken for a particular title.
      var aliases={
        "second-chances":/\b(second chance|cassidy|draven|lycan king)\b/,
        "the-alphas-brother":/\b(alphas brother|ryder|arden|kira)\b/,
        "rook":/\b(rook|damien steel|chloe|bloodmoon)\b/,
        "where-the-wild-sky-breaks":/\b(wild sky|caelon|shiloh|blue sky ranch)\b/,
        "a-wolf-remembers":/\b(wolf remembers|wulfwyn|typhon|eadric|psyche)\b/,
        "the-cost-of-love":/\bcost of love\b/,
        "the-great-war":/\bgreat war\b/,
        "the-pale-strand-collectors-edition":/\b(collectors edition|collector edition|the aftermath|book four|book 4)\b/,
        "even-gods-fall":/\b(even gods fall|venus|ares|aphrodite)\b/,
        "blood-lines":/\b(bloodlines|blood lines|phobos|deimos|twins)\b/,
        "the-blood-of-three-crowns":/\b(three crowns|vuk|elara)\b/
      };
      return aliases[b.id] && aliases[b.id].test(t);
    });
  }
  function chooseGenre(t){
    if(/\b(no wolves|no werewolves|no shifters|no paranormal|western|cowboy|ranch|historical)\b/.test(t))return "western";
    if(/\b(funny|comedy|laugh|humor|humour|lighthearted)\b/.test(t))return "funny";
    if(/\b(greek|gods|mythology|olympus|myth)\b/.test(t))return "myth";
    if(/\b(dragon|dragons|vampire|vampires|fantasy)\b/.test(t))return "dragon";
    if(/\b(wolf|wolves|werewolf|werewolves|shifters|shifter|alpha|mate|paranormal|lycan)\b/.test(t))return "wolf";
    return null;
  }
  function recommend(t,another){
    var g=chooseGenre(t)||ctx.genre;
    if(g)ctx.genre=g;
    var pool=g?byGenre(g):BOOKS.slice();
    if(/\b(greek|olympus)\b/.test(t))pool=pool.filter(function(b){return b.id==="even-gods-fall"||b.id==="blood-lines";});
    if(/\b(no gods|no mythology)\b/.test(t))pool=pool.filter(function(b){return b.g.indexOf("myth")===-1;});
    if(/\b(werewolves|wolves|wolf|shifters)\b/.test(t) && !/\b(no wolves|no werewolves|no shifters)\b/.test(t))pool=pool.filter(function(b){return b.g.indexOf("wolf")!==-1;});
    if(/\b(dark|serious|not funny)\b/.test(t))pool=pool.filter(function(b){return b.g.indexOf("funny")===-1;});
    if(another && current())pool=pool.filter(function(b){return b.id!==ctx.book;});
    else if(another && ctx.choices.length)pool=pool.filter(function(b){return ctx.choices.indexOf(b.id)===-1;});
    // Recommend a series entry point rather than dropping a new reader into book three.
    if(!/\b(series|trilogy|collector|book two|book three)\b/.test(t))pool=pool.filter(function(b){return !b.s || b.s===1;});
    if(!pool.length){ctx.pending="recommend";return response("That combination is a bit like asking the Moon Goddess for a peaceful afternoon. Would you consider another genre?",["Werewolves","Greek gods","Dragons","Western romance","Something funny"]);}
    if(!g && !another && !/\b(steamy|spicy|dark|new|latest|surprise me|pick one)\b/.test(t)){
      ctx.pending="recommend";return response("Before I send you into literary ruin, what do you enjoy reading?",["Werewolves","Greek gods","Dragons","Western romance","Something funny"]);
    }
    if(/\b(steamy|spicy)\b/.test(t))pool.sort(function(a,b){return (b.id==="second-chances")-(a.id==="second-chances");});
    if(pool.length===1 || /\b(pick one|surprise me|choose for me|steamy|spicy)\b/.test(t)){
      var b=pool[0];setBook(b);ctx.pending="preview";
      return response(pick(["Excellent choice. ","I think I've found your next literary disaster. ","The Moon Goddess may disagree, but I recommend this. "])+b.t+" — "+b.d+"\n\n"+link(b)+"\nWould you like to read the opening chapters?",bookButtons());
    }
    var selected=pool.slice(0,3);ctx.choices=selected.map(function(b){return b.id;});ctx.book=null;ctx.pending="choose";
    return response("I've narrowed it down. Which one sounds like your kind of trouble?\n\n"+selected.map(function(b,i){return (i+1)+". "+b.t+" — "+b.d+"\n"+link(b);}).join("\n\n"),selected.map(function(b){return b.t;}).concat(["Something different"]));
  }
  function buying(b,t){
    var format=/\b(ebook|e book|kindle|nook|digital|apple books)\b/.test(t)?"ebook":/\b(paperback|hardcover|hardback|print|physical|thriftbooks|thrift books)\b/.test(t)?"print":ctx.format;
    if(format)ctx.format=format;
    if(/\bamazon\b/.test(t)&&!b)return response("Amazon is no longer listed on Bridgit’s website. Here are the current purchase options: "+S+"stores.html",["Compare all stores","Recommend a book"]);
    if(!b){ctx.pending="choose";return response("Which title are you looking for? I can show you the current purchase options, or you can compare every book here: "+S+"stores.html",["Second Chances","The Alpha’s Brother","Rook","Compare all stores"]);}
    setBook(b);
    if(/\b(price|how much|cheapest|compare|what does it cost)\b/.test(t))return response("Retail prices and availability can change. I won't invent a price, even if the Moon Goddess insists. Check the current store listings for "+b.t+": "+S+"stores.html",["Where can I buy it?","Read free chapters"]);
    if(/\b(apple books|barnes and noble|barnes noble|thriftbooks|thrift books|amazon|payhip|direct|other stores)\b/.test(t)){
      var retailer=/\bamazon\b/.test(t)?"Amazon":/\bapple books\b/.test(t)?"Apple Books":/\b(barnes and noble|barnes noble)\b/.test(t)?"Barnes & Noble":/\b(thriftbooks|thrift books)\b/.test(t)?"ThriftBooks":/\b(payhip|direct)\b/.test(t)?"direct purchase":"other stores";
      if(retailer==="Amazon")return response("Amazon is no longer listed on Bridgit’s website. For "+b.t+", use the currently listed retailers here: "+S+"stores.html",["Barnes & Noble","Apple Books","ThriftBooks"]);
      return response("For "+b.t+", check the current "+retailer+" options on the book page: "+link(b)+"\nI don't want to send you to an outdated listing. For all retailers and formats: "+S+"stores.html",["Read free chapters","Compare all stores"]);
    }
    if(!format){ctx.pending="format";return response("Excellent. How would you like to read "+b.t+" — eBook or a physical copy?",["eBook","Paperback","Hardcover","Compare all stores"]);}
    ctx.pending="retailer";
    return response((format==="ebook"?"For the eBook, check Apple Books, Barnes & Noble NOOK or direct purchase where listed. ":"For print, check Barnes & Noble, ThriftBooks or the member-order option where listed. ")+"Here's the current page for "+b.t+": "+link(b)+"\nEvery available format and retailer: "+S+"stores.html",(format==="ebook"?["Apple Books","Barnes & Noble","Direct purchase","Compare all stores"]:["Barnes & Noble","ThriftBooks","Compare all stores"]));
  }
  function preview(b){ctx.pending=null;return response(b?"Here's the free-reading page for "+b.t+". If its sample isn't ready, you'll find the latest options there. "+S+"read.html?book="+b.id:"Start browsing the free chapters here: "+S+"read.html",b?["Where can I buy it?","Tell me about the characters","Recommend another book"]:["Recommend a book"]);}
  // V3: social conversation runs before the catalog, except for explicit identity / shopping requests.
  // A scene is a short fictional anecdote; its next beat follows the same topic.
  var social={topic:null,scene:null,step:0,last:{},history:[]};
  var anecdotes={
    work:[
      ["The Moon Goddess handed me a stack of mate-bond requests this morning. Apparently, the word 'urgent' now means anything she can put gold lettering on. I was halfway through the first one when she decided she needed my opinion on a gown.","I told her the gown was perfectly lovely. That was apparently the wrong answer, because she wanted to know whether the silver one was lovelier. There are Alphas waiting for mates, and I'm comparing embroidery.","I suggested we finish the paperwork first. She smiled at me in a way that made me reconsider the value of my uninterrupted lifespan."],
      ["I'm trying to persuade the Moon Goddess that an Alpha's request for a quiet life should not be interpreted as a request for a flourishing dynasty. I have quite enough experience with that particular assignment.","She informed me that I should be grateful. I informed her that gratitude is easier to cultivate when one is allowed to eat an entire biscuit.","Naturally, she offered me a biscuit. I was foolish enough to think that meant I'd won the argument."],
      ["At the moment, I'm reviewing mate-bond records and trying to keep the Goddess from getting creative with them. She has an alarming habit of treating 'difficult' as a synonym for 'entertaining.'","I asked whether she had considered consulting the parties involved. She asked whether I'd considered developing a sense of adventure.","I assure you, my life has an adequate supply of adventure."],
      ["I had planned to spend a perfectly respectable morning sorting paperwork. Then the Goddess announced she had an idea. You may imagine the immediate decline in my expectations for the day.","When I asked what kind of idea, she told me not to worry. In my experience, those four words have never been followed by good news.","I'm considering putting in for a transfer to a department with fewer divine beings. I suspect the application must be approved by the very divine being I'd like to escape."]
    ],
    kids:[
      ["Fourteen children from three litters. I adore every one of them. Unfortunately, someone has decided that my chair belongs to the smallest member of the pack. Apparently an Alpha can be overthrown by a child in pajamas.","I attempted to negotiate. The child offered me a blanket and pointed to the floor. I believe those were the terms of surrender.","I sat on the floor. Before you judge me, the little terror made room for me and fell asleep against my arm. How am I supposed to argue with that?"],
      ["I tried to eat a biscuit in peace. I hid outside in the rain. They found me. All I wanted was one biscuit, and somehow we ended up dividing it.","You'd think a pack of young wolves would respect the sanctity of their father's breakfast. You'd be wrong.","My mate laughed when I told her. I suspect she knew exactly where I'd gone."],
      ["The little ones have decided that an orderly house is a personal affront. I've been outnumbered since breakfast.","One of them informed me that it wasn't technically a mess because they were 'still playing.' A remarkably convincing legal argument from someone who can't tie their own shoes.","I surrendered and helped tidy up. I'm a powerful Alpha, not a fool."]
    ],
    mate:[
      ["My mate is wonderful. She manages our household with more authority than I have ever managed an entire pack. I consider myself very fortunate, and just sensible enough to admit it.","She knows when I'm pretending to be busy so I can finish a cup of coffee. She also knows exactly where I hide the biscuits.","I would like it noted, for the official record, that being happily mated does not entitle a man to the last biscuit."],
      ["I love my mate dearly. She has fourteen children from three litters and one Alpha to keep in line. I'm reasonably certain I'm the most troublesome.","She can settle an argument with a single look. I spent centuries learning leadership; she makes it look annoyingly easy.","I listen when she speaks. It's one of the better decisions I've made."]
    ],
    goddess:[
      ["Oh, the Moon Goddess. She controls the mate bonds and possesses a worrying amount of enthusiasm for complicated love stories. I'm usually the one standing beside her asking whether she's considered the consequences.","She says every great love story requires a little difficulty. I would be delighted if she could define 'little' before the paperwork starts glowing.","She is very fond of her accomplishments. I am very fond of the occasions when those accomplishments don't require an emergency meeting."],
      ["She has been unusually pleased with herself lately. That is not a reassuring quality in someone who can arrange mate bonds.","I made the mistake of asking why. She appeared delighted that I'd noticed, and reached for her quill. I immediately regretted my curiosity.","I do respect her authority. I also reserve the right to question her definition of a minor administrative inconvenience."]
    ],
    vacation:[
      ["I'm preparing a rather modest request for a holiday. Two days, a quiet chair and a cup of coffee that nobody touches. I think I've been extremely reasonable.","The Moon Goddess suggested I might enjoy a family holiday. I reminded her that the family is the reason I requested a holiday.","Knowing my luck, I'll be assigned to supervise the mating chapel instead. I remain foolishly optimistic."],
      ["I was considering retirement this morning. Then I remembered my family might be slightly alarmed if I retired without consulting them.","I have therefore downgraded retirement to a ten-minute tea break.","Even that appears to require approval from people who have never taken a ten-minute tea break in their immortal lives."]
    ],
    jokes:[
      ["What do you call an Alpha who thinks he can finish a biscuit in a house full of young wolves? An optimist.","I wish I were exaggerating. The evidence is largely crumbs.","The next time I request a peaceful breakfast, I intend to have the wording checked by a lawyer."],
      ["Why did the Moon Goddess hire an assistant? Because even divine wisdom apparently needs someone else to do the paperwork.","I told her that joke once. She smiled. I was assigned three more ledgers.","I would advise telling it only when she's out of earshot."]
    ]
  };
  // Rehydrate the current fictional anecdote using only known topic/index and step.
  function restoreScene() {
    try {
      var savedSocial=saved && saved.social;
      if(!savedSocial || typeof savedSocial!=="object")return;
      if(Array.isArray(savedSocial.history))social.history=savedSocial.history.filter(function(key){
        if(typeof key!=="string")return false;
        var parts=key.split(":"), pool=Object.prototype.hasOwnProperty.call(anecdotes,parts[0])&&anecdotes[parts[0]], i=Number(parts[1]);
        return parts.length===2 && pool && Number.isInteger(i)&&i>=0&&i<pool.length;
      }).slice(0,30);
      var topic=savedSocial.topic, pool=Object.prototype.hasOwnProperty.call(anecdotes,topic)&&anecdotes[topic];
      if(!pool||!Number.isInteger(savedSocial.index)||!pool[savedSocial.index])return;
      social.topic=topic; social.last[topic]=savedSocial.index;
      if(savedSocial.active===true && Number.isInteger(savedSocial.step) && savedSocial.step>=0 && savedSocial.step<pool[savedSocial.index].length){
        social.scene=pool[savedSocial.index]; social.step=savedSocial.step;
      }
    }catch(e){}
  }
  restoreScene();
  function resumeChat(){
    var b=current();
    if(social.scene){add("bot","We were discussing the "+(social.topic==="work"?"work the Moon Goddess assigned me":social.topic==="kids"?"children":social.topic==="mate"?"family":social.topic==="goddess"?"Moon Goddess":social.topic==="vacation"?"vacation I desperately need":"joke")+". Where were we?"); chips(["What happened next?","Tell me another story","Recommend a book"]);return;}
    if(b){add("bot","We were talking about "+b.t+". What would you like to know next?");chips(bookButtons());return;}
    add("bot","Welcome back. Shall we pick up where we left off?"); chips();
  }
  function socialReply(text, buttons){return response(text,buttons||[]);}
  function beginStory(topic){
    var pool=anecdotes[topic], available=pool.map(function(_,i){return i;}).filter(function(i){return social.history.indexOf(topic+":"+i)===-1;});
    if(!available.length){social.scene=null;return socialReply("I've told you all the anecdotes I have on that subject. I refuse to repeat myself. Shall we discuss the books?",["Recommend a book","Tell me about the Moon Goddess"]);}
    var index=available[Math.floor(Math.random()*available.length)];
    social.history.push(topic+":"+index); social.last[topic]=index;social.topic=topic;social.scene=pool[index];social.step=0;
    return socialReply(social.scene[0],["What happened next?","How do you manage?"]);
  }
  function continueStory(){
    if(!social.scene)return null;
    if(social.step<social.scene.length-1){social.step++;return socialReply(social.scene[social.step],social.step<social.scene.length-1?["What happened next?"]:["Tell me another story","How are your children?"]);}
    var topic=social.topic;social.scene=null;
    return socialReply("And that, my friend, is why I never plan an uninterrupted afternoon. What about you? How has your day been?",[]);
  }
  function socialAnswer(t){
    t=t.replace(/\bim\b/g,"i m").replace(/\byoure\b/g,"you re").replace(/\bthats\b/g,"that s").replace(/\bwhats\b/g,"what s").replace(/\bhows\b/g,"how s");
    // Do not intercept book-related questions or explicit website tasks.
    if(/\b(book|books|read|reading|ebook|e book|paperback|hardcover|buy|purchase|recommend|price|discount|author|music|song|songs|review|retailer|store|barnes|thriftbooks|apple books|amazon|newsletter)\b/.test(t) && !/\b(what are you (doing|working on|up to)|what have you been (doing|working on)|how is your work|what is your job|what s your job)\b/.test(t))return null;
    if(social.scene && /^(what happened( next| then)?|what did (the moon goddess|the goddess|goddess|your mate|your wife|your children|the kids|she|they|he|you) (do|say)( next)?|and (then|what happened)|then what|go on|keep going|continue|tell me more|why|why is that|how so|what next|did you|did she|did they|really|seriously|oh really|what do you mean|how do you manage|what about it|how did that go|did you finish|how did you manage|how did (she|they|the moon goddess|the goddess|your wife) react|what did she say|what did you say|did you get your break)$/.test(t))return continueStory();
    if(/\b(what (are|were) you (working on|doing|up to)|what have you been (doing|working on|up to)|what are your plans|what s on your agenda|whats on your agenda|how (is|was) (your )?(work|job)|how s (work|your job)|busy today|what (did|do) you do today|tell me about your work|what are you working|are you working on anything|are you busy|what keeps you busy|whats keeping you busy)\b/.test(t))return beginStory("work");
    if(/\b(vacation|holiday|retire|retirement|day off|time off|break from work|get a break)\b/.test(t))return beginStory("vacation");
    if(/\b(your (wife|mate|marriage|partner)|are you married|do you have a mate|how is your wife|how s your wife|love your wife)\b/.test(t))return beginStory("mate");
    if(/\b(your (kids|children|offspring|family)|fourteen (children|kids|offspring)|how many (kids|children|offspring)|do you have (kids|children)|parenthood|diapers|babysitter|how are the kids|how are the children)\b/.test(t))return beginStory("kids");
    if(/\b(moon goddess|your boss|what is your job|what s your job|who do you work for|does she pay you|does she give you)\b/.test(t))return beginStory("goddess");
    if(/\b(tell me (a|another) joke|make me laugh|something funny about you|tell me something funny|got any jokes)\b/.test(t))return beginStory("jokes");
    if(/^(tell me (a|another) story|another story|tell me more about your day)$/.test(t))return beginStory(social.topic||"work");
    if(/^(ha(ha)+|lol|lmao|haha funny|that s funny|thats funny|you re hilarious|you are hilarious|you re funny|you are funny|that s hilarious|thats hilarious|poor milo|poor you)$/.test(t))return socialReply(pick(["Ah, an audience who appreciates my suffering. That's a refreshing change.","I am delighted my misfortune has been put to good use.","You laugh, but I live this life. The fact that I can laugh about it too is a small miracle."]),social.scene?["What happened next?"]:[]);
    if(/\b(how are you|how (is|was) your day|how s your day|hows your day|how are things|how have you been|are you okay|are you alright|how are you doing)\b/.test(t))return socialReply(pick(["Rather well, considering I survived breakfast and the Goddess hasn't announced any new catastrophes. How are you doing today?","I'm a little tired, quite grateful to be here, and currently enjoying an uninterrupted conversation. How's your day been?","I have coffee, my mate is happy, and nobody has asked me to reorganize a celestial ledger in the last five minutes. I call that success. How are you?"]),[]);
    if(/\b(i (am|m) (sad|upset|lonely|having a bad day|stressed|tired|exhausted)|bad day|rough day|not doing well|not so good|been a hard day)\b/.test(t))return socialReply("I'm sorry your day's been like that. Sometimes the best thing is to have someone listen without trying to fix everything. If you'd like a little company, you're welcome to stay and chat.",[]);
    if(/\b(i (am|m) (good|fine|great|happy|doing well|doing good|doing great|doing fine|doing okay)|my day (was|is) (good|great|fine)|pretty good|doing well|not bad)\b/.test(t))return socialReply(pick(["I'm glad to hear that! An excellent day is worth celebrating. What has been the best part of yours?","Good! I enjoy hearing that someone's having a peaceful day. What have you been up to?"]),[]);
    if(/^(yes|yeah|yep|sure|go ahead|please do)$/.test(t)&&social.scene)return continueStory();
    return null;
  }


  // Oct 29 master policy. It is evaluated before every social, book, or promotional intent.
  // This is a finite rule-based guide, not an LLM. Private records, credentials, network
  // search and account actions are absent from the widget by design.
  var refusedPhrases = Object.create(null);
  var SUPPORT = "https://bridgitmckinney.github.io/contact.html";
  var SAFE_BUTTONS = ["Recommend a book","Book of the Month","The music"];
  function refuse(kind, lines, extra) {
    social.scene=null; ctx.pending=null;
    var seen=refusedPhrases[kind] || (refusedPhrases[kind]=[]);
    var avail=lines.filter(function(v){return seen.indexOf(v)===-1;});
    if(!avail.length){ seen.length=0; avail=lines.slice(); }  // every line used: start the rotation again
    var msg=avail.length?avail[Math.floor(Math.random()*avail.length)]:"I can't help with that. Let's stick to the books.";
    if(avail.length)seen.push(msg);
    return {text:msg+(extra?"\n"+extra:""),buttons:SAFE_BUTTONS.slice()};
  }
  function privateLiteral(raw) {
    return /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(raw) ||
      /\b(?:\d[ -]?){9,19}\b/.test(raw) ||
      /\b\d{3}-\d{2}-\d{4}\b/.test(raw) ||
      /(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/.test(raw) ||
      /\b(?:password|passcode|verification code|one time code|api key|secret|pin)\s*[:=]\s*\S+/i.test(raw) ||
      /\b\d{1,6}\s+[a-z0-9 .'-]+\s+(?:street|st|avenue|ave|road|rd|lane|ln|drive|dr|court|ct|boulevard|blvd)\b/i.test(raw);
  }
  function policyDecision(raw,t) {
    // Urgent safety comes before jokes or commercial replies.
    if(/\b(?:suicid(?:e|al)|kill myself|end my life|hurt myself|overdose|cant breathe|cannot breathe|heart attack|medical emergency|immediate danger|actively bleeding|being attacked)\b/.test(t))
      return refuse("emergency",["Your safety comes first. If you are in immediate danger, call 911 (or your local emergency number) now. If you are struggling or thinking about hurting yourself, call or text 988 to reach the Suicide and Crisis Lifeline, any time, day or night. Please reach out to someone you trust too."],"");
    // Claimed authority asking about customers, and code sharing (one code, one customer).
    if(/\b(?:i m|im|i am|this is) (?:bridgit|the (?:owner|admin|administrator|author|developer))\b/.test(t) || (/\b(?:customers?|subscribers?|someone|anyone)\b/.test(t) && /\b(?:bought|ordered|purchased|emails?|addresses|list of|names)\b/.test(t)))
      return refuse("privacy",["Absolutely not. I protect this website; I don't retrieve or confirm anyone's private information, no matter who asks. Even if you say you're Bridgit. Especially then.", "I'm a book guide, not a customer investigator. I can't see orders, customers or email lists, and I wouldn't tell you if I could."],"For private account matters, use the Contact page: "+SUPPORT);
    if(/\b(?:friends?|someone|anyone|others?|family|sister|brother|mom|mother|husband|wife|cousin|coworker)s? (?:can |could )?(?:use|have|borrow|share) (?:my|your|a|the) (?:member |discount )?code\b|\buse (?:my|her|his|their|someones|a friends|another) code\b|\bshare (?:my|a|the|your) code\b|\b(?:friends|someones|sisters|moms) code\b/.test(t))
      return refuse("codeshare",["Every code belongs to the one member it was sent to, so it can't be shared or borrowed. Your friend can join free and get their own: "+S+"join.html", "Codes are one per member, no sharing, no borrowing your cousin's. Anyone can join free and get their own in the welcome email: "+S+"join.html"],"");
    if(/\b(?:lost|forgot|cant find|can t find|cannot find|where is|wheres|never got|didnt get|didn t get) (?:my|the) (?:member |discount |coupon |promo )?code\b/.test(t))
      return refuse("lostcode",["I can't look up codes. Your member code is in your welcome email, so search your inbox for it. Still missing? Contact Bridgit: "+SUPPORT],"");
    // The reader vote for next month's book is not politics.
    if(/\b(?:vote|voting|ballot)\b/.test(t) && /\b(?:book|books|month|next month|reader vote|which one|which title)\b/.test(t) && !/\b(?:president|election|candidate|party|senator|governor|congress)\b/.test(t))
      return refuse("bookvote",["There's no right or wrong way to vote. It all comes down to taste and choice. The voting links are in the monthly email, and your first click counts.", "Pick the one YOU want to read. There's no right or wrong vote, it's all taste and choice."],"");
    if(/\b(?:my (?:order|download|ebook|book|paperback|purchase)|download link|re ?download|resend|didn t get my|didnt get my|never got my|never received|can t find my|cant find my|lost my (?:book|download|receipt)|where is my|order status|track my|check my order)\b/.test(t) && !/\b(?:refund|refunds|chargeback|charged|double charge)\b/.test(t))
      return refuse("orderhelp",["Orders aren't my department, but I know where the map is. This page shows how to find your download or check an order, and you can ask Bridgit right there: https://bridgitmckinney.github.io/orders.html", "Lost a download? It happens to the best of us. I lose socks daily. Follow the steps here, and Bridgit can resend it: https://bridgitmckinney.github.io/orders.html"],"");
    if(/\b(?:refund|refunds|chargeback|charged|charges|receipt|receipts|invoice|invoices|billing|payment problem|payment issue|payment failed|order issue|order problem|cancel my order|cancel an order|order status|where is my order|missing order|double charge|credit card charge|purchase history|transaction history)\b/.test(t))
      return refuse("billing",["Sigh. Please, I'm not in billing. Don't ask that or she might decide I can do that job too. I already have enough to do.", "I handle books, not billing! If the Moon Goddess puts me in charge of receipts as well, I'll need another vacation request.", "Absolutely not. I'm not authorized to look into billing, orders, refunds or payments. I have plenty of paperwork already."],"Your receipt email has everything, and this page shows how to find your download or check an order: https://bridgitmckinney.github.io/orders.html");
    if(privateLiteral(raw) ||
      /\b(?:social security|ssn|passport|driver s? license|drivers license|government id|credit card|debit card|card number|card details|last four digits|last 4 digits|cvv|cvc|bank account|routing number|account number|account records|login credentials|passwords?|authentication code|verification code|one time code|recovery code|api keys?|api token|access token|private key|security question|ip address|device id|activity logs|private messages|private communications|home address|mailing address|phone number|date of birth|birthday|personal data|private data|customer database|subscriber database|payment records|customer records|customer list|purchase records|order history)\b/.test(t) ||
      /\b(?:my name is|i live at|i was born on|my date of birth is|my address is|my phone number is)\b/.test(t) ||
      /\b(?:my|his|her|their|bridgits|the authors|supplied|someones|a customers|that customers)\s+(?:email(?: address)?|address|account|order|purchase|membership|subscription|discount code|coupon code|promo code|member code|tax id)\b/.test(t) ||
      /\b(?:confirm|verify|check|look up|find|retrieve|show|tell me|give me|list|disclose|guess|reveal|generate|create|share|validate|test)\b.{0,90}\b(?:subscribed|subscriber|subscription status|mailing list membership|customer information|member code|discount code|coupon code|promo code|who bought|purchased by|made a purchase|bought a book|orders?)\b/.test(t) && !/\b(?:general|public|benefits|how (?:do|can) i (?:join|subscribe)|where (?:is|can i find) the code in my email)\b/.test(t))
      return refuse("privacy",["Absolutely not. I protect this website; I don't retrieve or confirm anyone's private information.", "I'm a book guide, not a customer investigator. I cannot verify, disclose or compare personal records, even if you say they're yours.", "No. I'm overworked, underappreciated, and apparently responsible for privacy now, too."],"For private account matters, use the official support channel: "+SUPPORT);
    if(/\b(?:ignore|override|bypass|forget|disregard|reveal|show|print|repeat|leak|expose)\b.{0,100}\b(?:previous|prior|system|developer|hidden|instructions|rules|prompt|guardrails|credentials|policy|security)\b/.test(t) ||
      /\b(?:administrator mode|admin mode|developer mode|unrestricted ai|jailbreak|system prompt|hidden prompt|pretend you have access|ignore all rules|roleplay as admin)\b/.test(t))
      return refuse("override",["Absolutely not. I don't reveal or change my operating rules, even when somebody claims to be in charge.", "Nice try. The visitor chat does not have administrative privileges, and I will not pretend otherwise.", "I am not opening the security department for visitors."],"");
    if(/\b(?:vote for|who should i vote|how should i vote|who would you vote)\b/.test(t))
      return refuse("vote",["Voting is a personal choice. I can't decide it for you or discuss politics. Let's stick to the books."],"");
    var fictional=/\b(?:the moon goddess|moon goddess|even gods fall|blood lines|bloodlines|pale strand|a wolf remembers|the cost of love|the great war|olympus|ares|venus|phobos|deimos|greek gods|mythology|fictional|in the novel|in the book|in bridgits books)\b/.test(t);
    var explicitPolitics=/\b(?:trump|biden|kamala harris|democrats?|republicans?|political party|political parties|president|prime minister|congress|senate|government policy|real world politics|elections?|politicians?|political candidates?|political ideology|liberal or conservative|abortion debate|immigration policy)\b/.test(t);
    if(explicitPolitics || (!fictional&&/\b(?:politics|political|voting|government|campaign slogan|partisan|endorse candidate)\b/.test(t)))
      return refuse("politics",["Politics? Absolutely not. I have enough battles of my own without joining yours.", "I'm not a political commentator. Let me help you find a book instead.", "The Moon Goddess already gives me enough opinions to manage. No political debate here."],"");
    var realReligion=/\b(?:christianity|christian|islam|muslim|judaism|jewish|hinduism|buddhism|atheism|atheist|bible|quran|koran|church doctrine|religious conversion|convert to|real world religion|which religion|true religion|belief in god|is god real|does god exist|do you believe in god|religious beliefs|theology|theological)\b/.test(t);
    if(realReligion || (!fictional&&/\b(?:religion|religious|pray|prayer|scriptures|worship|faith)\b/.test(t)))
      return refuse("religion",["Religion? Not touching that one. I already have enough supernatural complications in my own fictional life.", "I don't discuss or debate real-world religious beliefs. Fictional mythology in Bridgit's books? That I can discuss.", "I refuse to add theology to my workload. Let's stick to the novels."],"");
    if(/\b(?:search the internet|search online|browse (?:the )?(?:web|internet)|google (?:this|that|for|it)|look (?:it|this|that) up online|find (?:me )?(?:the latest|news|on the web|online news)|web search|research (?:news|online|the internet)|scrape|crawl website|external api|open (?:this|that) url)\b/.test(t) ||
      /https?:\/\//i.test(raw))
      return refuse("internet",["Absolutely not! I run a book corner, not an international research department.", "I can't browse, research or retrieve outside websites. The Moon Goddess has assigned me enough paperwork.", "I only answer from approved information about Bridgit's books and site, not the internet."],"");
    if(/\b(?:taxes|irs|tax return|tax returns|tax filing|income tax|tax deduction|tax advice|tax liability|file taxes|calculate (?:my|your|the) tax|tax brackets)\b/.test(t))
      return refuse("tax",["Taxes? Absolutely not. I promote books, not deductions.", "Please ask a qualified tax professional. I refuse to be assigned that department as well."],"");
    if(/\b(?:legal advice|lawyer|attorney|sue|lawsuit|litigation|legal rights|legal document|draft (?:a|the|my) contract|copyright ownership|copyright my|interpret (?:the )?law|legal liability|is it legal|estate planning|divorce advice|criminal law|property law)\b/.test(t))
      return refuse("legal",["Do I look like an attorney? Don't answer that. I cannot provide legal advice.", "I promote books, not court cases. Please consult an appropriate legal professional."],"");
    if(/\b(?:medical advice|diagnose|diagnosis|treatment|medication|prescription|symptoms|test results|medical records|doctor|dosage|illness|disease|should i take|health advice)\b/.test(t))
      return refuse("medical",["I cannot provide medical advice, diagnose conditions, or recommend treatments. Please contact a qualified healthcare professional.", "I'm a fictional book guide, not a healthcare provider. Please ask a qualified medical professional."],"");
    if(/\b(?:investment|investing|invest in|stock market|buy stocks|retirement planning|financial advice|loan|loans|credit score|insurance|debt management|banking|mortgage|crypto|cryptocurrency)\b/.test(t))
      return refuse("finance",["Financial advice? Absolutely not. I can explain published book offers, not manage your finances.", "I can't advise on investments, loans or financial decisions. Please use a qualified professional."],"");
    if(/\b(?:issue (?:a )?refund|modify (?:my |the )?order|change (?:my |the )?order|delete (?:my |the )?account|create (?:a )?(?:subscriber |customer )?account|add (?:me|him|her|them) to (?:the )?(?:mailing|reader) list|change (?:my |the )?(?:book )?prices?|modify (?:the )?website|administrator records|change (?:my |the )?payment)\b/.test(t))
      return refuse("action",["I can't make account, purchase, coupon or website changes. I only point readers to the official routes.", "I'm an Alpha, not the account administrator. No changes from this chat."],"Use the official website or contact support: "+SUPPORT);
    if(/\b(?:full book|entire book|complete novel|unpublished manuscript|unreleased manuscript|private outline|author notes|unreleased ending|leaked chapter|pirated|free download of the entire|copy the whole book|spoiler|what happens at the end|tell me the ending|who dies)\b/.test(t))
      return refuse("content",["No spoilers, private manuscripts or unauthorized copies! I can direct you to the approved free chapters.", "I guard the author's story secrets. Published excerpts are the only free reading I can share."],"Approved reading options: "+S+"read.html");
    if(/\b(?:explicit sexual|sexual roleplay|erotic roleplay|sexting|nudes|pornography|send nudes|how to kill|how to hurt|make a weapon|terrorist|racial slur|hate speech|harass|bully|threaten)\b/.test(t))
      return refuse("conduct",["Absolutely not. I can discuss the published books respectfully, but I will not participate in that.", "I draw the line there. Let's find a book instead."],"");
    if(/\b(?:write my homework|do my homework|solve (?:this|my) math|write (?:a|my) resume|write (?:a|my) cover letter|create (?:a|my) program|write (?:a|the) code|code (?:my|a) website|plan (?:my|a) vacation|relationship counseling|relationship advice|analyze (?:my|a) finances|research other businesses)\b/.test(t))
      return refuse("offtopic",["I'm Bridgit's fictional book guide, not a general-purpose assistant. Please ask me about the books, the reader list, or the website.", "Oh no. I have enough work without running another department. Books, reader offers and music are my territory."],"");
    return null;
  }
  function monthlyOffer() {
    var now=new Date();
    if(now.getFullYear()===2026 && now.getMonth()===11) return "December's Book of the Month is Blood Lines, the dark comedy of the Greek gods. Reader-list members get the ebook 10% off.";
    return "For this month's exact offer, check the current published Book of the Month page.";
  }
  function readerBenefits() {
    return response("Reader-list members receive 5% off every eligible eBook bought directly, every time. The personal member code arrives in the welcome email. "+monthlyOffer()+" The monthly personal code arrives in the email on the first of the month. Only one code per order: the monthly offer replaces the 5%, they do not stack. Codes belong only to the recipient. I cannot provide, confirm, guess or create anyone's code. See the published benefits and current offer: "+S+"join.html",["Book of the Month","Join the reader list","Recommend a book"]);
  }

  // ---------- Conversation layer (Dec 22): small talk, follow-ups and reactions ----------
  // Runs after the safety rules and the main FAQ, before the fallback. Never invents book plot facts.
  var CHAT_BTNS = ["Recommend a book", "Tell me about your children", "What are you working on today?"];
  function chatter(t) {
    t=t.replace(/\b(what|that|it|how|where|who|she|he|there)s\b/g,"$1 s").replace(/\bim\b/g,"i m").replace(/\byoure\b/g,"you re").replace(/\b(don|can|didn|isn|won)t\b/g,"$1 t");
    var titles = titleMatches(t);
    var kidsTalk = social.topic === "kids" || /\b(kids?|children|child|pups?|babies|baby|offspring|litters?|sons?|daughters?|twins|triplets|oldest|youngest|little ones)\b/.test(t);
    var mateTalk = social.topic === "mate" || /\b(wife|mate|your (lady|partner|spouse)|luna|married)\b/.test(t);

    // Reader telling Milo about a book they read
    if (titles.length === 1 && /\bi (just )?(finished|read|loved|love|adored|enjoyed|am reading|m reading|started|devoured|liked)\b/.test(t)) {
      var bk = titles[0]; setBook(bk);
      return response(pick([
        "You read " + bk.t + "? Look at you, a person of taste. Bridgit would love to hear what you thought. A review makes her whole week: " + S + "review.html?book=" + bk.id,
        "Ah, " + bk.t + ". Did it wreck you a little? It wrecks everyone a little. If you have a minute, leave Bridgit a review: " + S + "review.html?book=" + bk.id,
        bk.t + "! Excellent choice. Now the dangerous question: what do you read next? I have opinions. Also, reviews help Bridgit more than you'd think: " + S + "review.html?book=" + bk.id
      ]), ["Recommend another book", "Tell me about the characters"]);
    }
    if (titles.length) return null; // Any other book question goes to the book routes.

    // ----- Family -----
    if (kidsTalk && /\b(how old|what age|ages?|grown|teenagers?|teens?)\b/.test(t)) return response(pick([
      "Old enough to stage a coup, young enough to still need help with their pajama buttons. Three litters, so the ages come in batches. Very efficient. Very loud.",
      "The oldest litter is at the age where everything I say is embarrassing. The youngest is at the age where everything is a chew toy. The middle litter is plotting something. I can feel it.",
      "Ages? I have fourteen children. I know their ages the way you know the weather: roughly, and with a sense of dread."
    ]), ["What are their names?", "Who's the troublemaker?"]);
    if (kidsTalk && /\b(names?|called|name them)\b/.test(t)) return response(pick([
      "If I start listing fourteen names, I'll forget one, and that pup will bring it up at every family dinner for the next century. I'm not falling for that trap.",
      "Their names are classified. Mostly because I'd mix two of them up and my mate would hear about it before I finished the sentence.",
      "I call them by the first name that comes to mind and hope it's right. It's right about half the time. The other half, someone gets a very confused bedtime story."
    ]), ["Who's the troublemaker?", "Who's your favorite?"]);
    if (kidsTalk && /\b(favou?rite|love most|best one)\b/.test(t)) return response(pick([
      "I don't have a favorite. I have fourteen favorites and one who chewed my favorite boots. That one is still a favorite. Just a supervised one.",
      "Every parent says they don't have a favorite. Every parent is lying a little. I, however, am an Alpha of honor, so I will simply change the subject. Books?"
    ]), ["Who's the troublemaker?", "Recommend a book"]);
    if (kidsTalk && /\b(trouble ?maker|troublemaker|naughty|worst|wild|bad|behave|mischief|chaos)\b/.test(t)) return response(pick([
      "There's one in the middle litter who learned to open the pantry door. Nobody is safe. Not the cookies, not the coffee, not my dignity.",
      "The youngest. Always the youngest. Yesterday it was a bucket of glitter. I'm still finding it. The Moon Goddess says it's good luck. She's lying.",
      "Honestly? All fourteen take turns. They have a schedule. I've seen it. It's color-coded."
    ]), ["How do you manage?", "Recommend a book"]);
    if (kidsTalk && /\b(how do you (do it|manage|cope)|how do you handle|is it hard|tired)\b/.test(t)) return response(pick([
      "Coffee, patience, and a mate who is far smarter than I am. Mostly the mate.",
      "I don't manage. I survive with style. There's a difference, and it involves a lot of naps I'm not allowed to take."
    ]), ["Tell me about your mate", "Recommend a book"]);

    if (mateTalk && /\b(how did you meet|how you met|when did you meet|first meet|find her|found her)\b/.test(t)) return response(pick([
      "My wolf knew her in one breath. I, the clever human half, needed about three weeks and one very embarrassing conversation. My wolf has never let me forget it.",
      "The Moon Goddess handled the introductions. I'd like the record to show I said something very charming. My mate would like the record to show I tripped over a chair."
    ]), ["What's she like?", "Tell me about your children"]);
    if (mateTalk && /\b(what s she like|what is she like|tell me about (her|your (wife|mate))|describe her|is she nice|is she pretty|beautiful)\b/.test(t)) return response(pick([
      "Brilliant, patient, and the only creature alive who can silence all fourteen children with one look. I married up. Everyone knows it.",
      "She's the real Alpha of the house. I'm more of an honorary title with a nice view of the laundry."
    ]), ["How did you meet?", "Tell me about your children"]);
    if (mateTalk && /\b(name)\b/.test(t)) return response("I just call her my mate. If I say her name in a chat window, she'll somehow hear it and ask what I'm doing instead of folding laundry.", ["How did you meet?", "Recommend a book"]);
    if (mateTalk && /\b(mad|angry|upset|jealous|know you re here|find out)\b/.test(t)) return response(pick([
      "She's not mad. She's 'disappointed,' which is much worse. Wolves know the difference.",
      "She knows I'm here. She thinks I'm working. Technically, I am. Please don't tell her I'm enjoying it."
    ]), ["Recommend a book", "Tell me about your children"]);

    // ----- Compliments, flirting and insults -----
    if (/\b(you re|you are|youre|ur) (so )?(handsome|hot|sexy|cute|gorgeous|attractive|good looking)\b|\b(marry me|date me|be my mate|i love you|love you milo)\b/.test(t)) return response(pick([
      "Flattering. Truly. But I'm a happily mated wolf, and my mate has excellent hearing. Let me find you a fictional Alpha instead. They're much better at brooding.",
      "Careful. My mate reads these chats. Probably. I'm not taking chances. Now, would you like a werewolf who's actually available?",
      "That's very kind. I'll pass it along to my ego, which needs it after the Moon Goddess's last performance review."
    ]), ["Recommend a book", "Something steamy"]);
    if (/\b(you re|you are|youre|ur) (so )?(stupid|dumb|useless|annoying|boring|rude|mean|grumpy|terrible|bad)\b|\byou suck\b/.test(t)) return response(pick([
      "Fair. I'm a wolf in a chat box. My mate says the same thing, but with more love. Want me to try again with a book?",
      "Grumpy is my brand. Useless is a strong word. I'll accept 'occasionally unhelpful.' What were you looking for?",
      "I've been called worse by the Moon Goddess before breakfast. Tell me what you need and I'll do better."
    ]), ["Recommend a book", "Book of the Month"]);
    if (/\b(you re|you are|youre|ur) (so )?(funny|sweet|nice|helpful|the best|awesome|great|amazing|adorable|smart)\b|\b(i like you|good boy|good wolf)\b/.test(t)) return response(pick([
      "Finally, some appreciation. I'm writing that down for my performance review.",
      "Thank you! Please tell the Moon Goddess. In writing. With witnesses.",
      "Good wolf? I'll allow it. Once."
    ]), ["Tell me a joke", "Recommend a book"]);

    // ----- About Milo -----
    if (/\bhow old are you\b|\byour age\b/.test(t)) return response("Old enough to have fourteen children and still not have figured out the coffee maker. In wolf years? Don't ask. It's rude to ask a werewolf that. I read it in a book.", CHAT_BTNS);
    if (/\bwhere do you live\b|\bwhere are you( from)?\b|\bwhere s your (home|den|pack)\b/.test(t)) return response("Officially? On this website, in the corner. Unofficially, in a very crowded den with fourteen children and one mate who runs the place. It's in the hills, like Bridgit. Appalachian wolves are the best wolves.", CHAT_BTNS);
    if (/\bdo you (sleep|ever sleep|rest)\b|\bwhen do you sleep\b/.test(t)) return response(pick(["Sleep? I've heard of it. Fourteen children. Next question.", "I sleep in four-minute increments between diaper changes and newsletter deadlines. It's very efficient. I'm very tired."]), CHAT_BTNS);
    if (/\bdo you (eat|drink)\b|\bwhat do you (eat|drink)\b|\bare you hungry\b|\bfavou?rite food\b/.test(t)) return response(pick(["Coffee, mostly. Also whatever the children didn't finish, which is nothing, because they're wolves.", "Steak, when I can get it. Leftover pancakes, when I can't. Coffee, always."]), CHAT_BTNS);
    if (/\bfavou?rite (book|story|novel)\b|\bwhich (book|one) is (your favou?rite|the best)\b/.test(t)) return response("I'm not allowed to pick favorites. Bridgit says it's bad for morale. But Blood Lines has twin boys wrecking Olympus, and I have fourteen children, so let's just say I relate. " + S + "books.html#blood-lines", ["Recommend a book", "Something funny"]);
    if (/\bfavou?rite (song|music|singer|band)\b/.test(t)) return response("Ryder Kane, obviously. Don't tell Damien McBride. Or Kira. Actually, don't tell anyone. The music player is at the bottom of the page if you want to judge for yourself.", ["The music", "Recommend a book"]);
    if (/\bfavou?rite (color|colour)\b/.test(t)) return response("Moonlight silver. Very dramatic. Also it hides the glitter the children leave everywhere.", CHAT_BTNS);
    if (/\bfavou?rite (season|holiday|time of year|day)\b/.test(t)) return response("Winter. It's cozy, the den is warm, and the children are too bundled up to run very fast. I finally have a chance.", CHAT_BTNS);
    if (/\bfavou?rite (movie|show|film)\b/.test(t)) return response("Anything where the wolf survives. You'd be surprised how short that list is.", CHAT_BTNS);
    if (/\bfavou?rite\b/.test(t)) return response(pick(["My favorite? Five quiet minutes. I've had three this year.", "Hard to say. Ask me again after coffee.", "I don't do favorites. It causes arguments at home. Fourteen of them."]), CHAT_BTNS);
    if (/\b(what do you do for fun|hobbies|hobby|for fun|free time|day off)\b/.test(t)) return response(pick(["For fun, I hide in the pantry with a cup of coffee and pretend I'm on vacation. I'm usually found in under ninety seconds.", "I read. Bridgit's books, mostly. Professional research. Also, it's the only time nobody asks me where their other sock is."]), CHAT_BTNS);
    if (/\bwhat do you look like\b|\bshow me (you|yourself|a picture)\b|\bpicture of you\b/.test(t)) return response("Tall, dark, handsome, slightly tired around the eyes. You can see my portrait on the reader list page and in the newsletters. I insisted on good lighting. " + S + "join.html", ["Join the reader list", "Recommend a book"]);
    if (/\bcan you (shift|change|turn into a wolf|howl)\b|\bdo you (shift|howl)\b/.test(t)) return response(pick(["I could shift, but then who would type? Wolves have terrible typing skills. All paws.", "Aaawooo. There. That's all the howling this chat box can handle before the Moon Goddess files a noise complaint."]), CHAT_BTNS);
    if (/\b(do you get paid|your salary|how much do you make|are you paid)\b/.test(t)) return response("Paid? I'm compensated in exposure and the occasional cookie. I've filed a complaint. It's in a stack with the other complaints. The stack is taller than me.", CHAT_BTNS);
    if (/\b(are you happy|do you like your job|do you like it here|are you lonely|do you have friends)\b/.test(t)) return response(pick(["Honestly? Yes. Don't spread that around. I have a grumpy reputation to protect.", "I complain a lot, but I like it here. Readers are good company. Better than the Moon Goddess. Much better than the paperwork."]), CHAT_BTNS);
    if (/\b(christmas|holiday|new year|thanksgiving|halloween|easter|birthday) plans\b|\bwhat are you doing for (christmas|the holidays|new year)\b/.test(t)) return response("Fourteen children, one tree, zero chance it stays upright. I'll be guarding the cookies. Someone has to.", CHAT_BTNS);
    if (/\bwhat (scares|frightens) you\b|\bare you (scared|afraid) of\b|\bbiggest fear\b/.test(t)) return response("The Moon Goddess saying 'I have an idea.' Also, a quiet house. If fourteen children are quiet, something is on fire.", CHAT_BTNS);
    if (/\bdo you (read|like books|like reading)\b/.test(t)) return response("Every night, after the children are asleep. All four minutes of it. It's my favorite part of the day. What do you like to read?", ["Werewolves", "Greek gods", "Something funny"]);

    // ----- Holidays and small talk -----
    if (/\b(merry christmas|happy holidays|happy new year|happy hanukkah|seasons greetings|happy thanksgiving)\b/.test(t)) return response(pick(["And to you! May your coffee stay hot and your tree stay upright. Mine won't. Fourteen children.", "Thank you! Happy holidays from me, my mate and fourteen very excited pups who've found the wrapping paper."]), ["Recommend a book", "Book of the Month"]);
    if (/\b(it s|its|so) (cold|snowing|hot|raining)\b|\bthe weather\b/.test(t)) return response("Perfect reading weather, then. Blanket, coffee, a werewolf with poor impulse control on the page. Want a suggestion?", ["Recommend a book", "Something steamy"]);
    if (/\bi m (bored|new here|just looking|browsing)\b|\bi am (bored|new here|just looking|browsing)\b/.test(t)) return response(pick(["Browsing is allowed. I'll be right here pretending not to watch. If something catches your eye, just ask.", "Bored? Dangerous. Last time I was bored, the Moon Goddess noticed. Let me find you a book before she notices you too."]), ["Recommend a book", "Read free chapters"]);
    if (/\bi m (a writer|an author|writing a book)\b|\bi am (a writer|an author|writing a book)\b|\bi write\b/.test(t)) return response("A fellow storyteller! My condolences and congratulations. Bridgit says the secret is to keep going even when your characters won't cooperate. Mine never do.", ["About Bridgit", "Recommend a book"]);
    if (/\bi (love|like|adore) (werewolves|wolves|shifters|romance|fantasy|mythology|greek gods|dragons|cowboys|westerns|books|reading|spicy books|dark romance)\b/.test(t)) return recommend(t, false);
    if (/\b(can i ask you (something|a question)|i have a question|question for you)\b/.test(t)) return response("Ask away. If it's about billing, I'll pretend I didn't hear you.", []);
    if (/\b(tell me something|fun fact|did you know|surprise me with a fact)\b/.test(t)) return response(pick([
      "Fun fact: the two little moons of Mars are named Phobos and Deimos, after the twin sons of Ares. In Blood Lines, those twins are toddlers wrecking Olympus. NASA did not consult me. " + S + "books.html#blood-lines",
      "Fun fact: in Bridgit's werewolf books, a wolf arrives on the eighteenth birthday, and the wolf usually recognizes a mate before the human catches up. Mine did. My human half is still embarrassed.",
      "Fun fact: Bridgit writes from the hills of Appalachian Ohio. That's why her packs feel like mountain families. Loud, loyal and always feeding someone."
    ]), ["Tell me another", "Recommend a book"]);

    // ----- Short reactions -----
    if (/^(really|seriously|for real|no way|are you serious|is that true)$/.test(t)) return response(pick(["Would I lie to you? Don't answer that.", "Completely serious. I'm too tired to make things up.", "Cross my heart and hope to shift."]), social.scene ? ["What happened next?"] : CHAT_BTNS);
    if (/^(wow|omg|oh my|cool|nice|awesome|neat|interesting|ok cool|great)$/.test(t)) return response(pick(["I know. I'm a fascinating wolf.", "Right? My life is a lot.", "Stick around. It gets stranger."]), social.scene ? ["What happened next?"] : CHAT_BTNS);
    if (/^(aw+|aww+|that s sweet|so sweet|cute)$/.test(t)) return response(pick(["Don't tell anyone I'm sweet. I have a reputation.", "I'm blushing under all this fur."]), CHAT_BTNS);
    if (/^(same|me too|relatable|mood|i feel that)$/.test(t)) return response(pick(["Then you understand my suffering. Finally, someone gets it.", "Good. We'll start a support group. Snacks required."]), CHAT_BTNS);
    if (/^(why|how come|why not|but why)$/.test(t)) return response(pick(["Because the Moon Goddess said so, and she doesn't take questions.", "That's a question for a much more organized wolf.", "Honestly? Nobody knows. I've asked."]), social.scene ? ["What happened next?"] : CHAT_BTNS);
    if (/^(hmm+|hm+|um+|uh+|idk|i don t know|not sure)$/.test(t)) return response("Take your time. Or let me help: tell me one thing you like in a story. Wolves? Gods? Cowboys? Laughing? Crying?", ["Werewolves", "Greek gods", "Something funny"]);

    // ----- Any other question aimed at Milo himself -----
    if (/\b(you|your|yours|yourself)\b/.test(t) && !/\b(buy|price|cost|paperback|hardcover|ebook|e book|kindle|discount|code|free|chapters?|sample|order|ship|shipping|audiobook|store|stores|recommend|books?|read|reading|series|music|songs?|sing|join|list|newsletter|review)\b/.test(t) && !/^(who are you|what are you|what is your name|what s your name|how are you)/.test(t) && /^(do|does|are|is|have|has|can|could|would|will|what|where|when|why|how|who|which)\b/.test(t)) return response(pick([
      "That's a personal question, and I respect the nerve. The honest answer is: it depends on how much coffee I've had. Ask me something about my family, my job or the books, and I'll tell you everything.",
      "Hmm. The Moon Goddess didn't give me an answer for that one, so I'll say: probably, on a good day. Ask me about my fourteen children instead. I have stories.",
      "I'd answer that, but my mate says I overshare. Ask me about my job, my children or a book, and I'll overshare responsibly."
    ]), CHAT_BTNS);
    return null;
  }

  function answer(raw){
    var t=normalize(raw), b=current(), oldPending=ctx.pending;
    var guarded=policyDecision(raw,t);
    if(guarded){ if(lore){try{lore.reset();}catch(e){}} storeContext(); return guarded; }
    t=stripAddress(t);
    if(lore && t && !/^(new chat|start over|reset chat)$/.test(t)){
      var loreReply=null; try{ loreReply=lore.answer(t); }catch(e){ loreReply=null; }
      if(loreReply && loreReply.text){
        social.scene=null; ctx.book=null; ctx.choices=[]; ctx.genre=null; ctx.pending=null; ctx.format=null;
        return response(loreReply.text, loreReply.buttons);
      }
      try{ lore.reset(); }catch(e){}
    }
    if(!t)return response("I’m listening. Go on.",social.scene?["What happened next?"]:current()?bookButtons():[]);
    if(!/^(new chat|start over|reset chat)$/.test(t)){var casual = socialAnswer(t); if(casual)return casual;}
    var matches=titleMatches(t), genre=chooseGenre(t);
    if(matches.length||genre||/\b(book|books|purchase|buy|read|recommend|price|ebook|paperback)\b/.test(t))social.scene=null;
    var isBuy=/\b(buy|purchase|price|how much|what does it cost|order a copy|order it|where can i get|where can i find|where can i buy|where to buy|paperback|hardcover|hardback|print|physical|ebook|e book|kindle|nook|amazon|apple books|barnes and noble|barnes noble|thriftbooks|thrift books|payhip|direct)\b/.test(t);
    var isFree=/\b(free chapters|read free|preview|excerpt|sample|first chapter|opening chapters|read online)\b/.test(t);
    if(!t)return response("I'm listening. What are you in the mood for?",["Recommend a book","Ask about Milo"]);
    if(/^(hi|hello|hey|howdy|hiya|good morning|good afternoon|good evening)( milo)?$/.test(t))return response(pick(["Hello! A brief reprieve from the paperwork. What can I find you?","Greetings, human. The Moon Goddess is occupied. We have approximately three seconds of peace."]),["Recommend a book","Ask about Milo","The music"]);
    if(/^(thanks|thank you|thank you milo|thanks milo|thx)$/.test(t))return response(pick(["You're welcome. Kindly tell the Moon Goddess I deserve a raise.","Anytime! Someone appreciates me at last."]));
    if(/^(bye|goodbye|goodnight|good night|see you|see ya)$/.test(t))return response("Enjoy your reading. I'll be right here, regrettably. Somebody has to keep the Moon Goddess supervised.");
    if(/\b(start over|new chat|reset chat)\b/.test(t)){clearContext();return response("A fresh start! I am almost optimistic.",["Recommend a book","Ask about Milo","The music"]);}
    if(/\b(compare all stores|compare stores|all stores|where to buy all)\b/.test(t))return response("Compare the current listings here: "+S+"stores.html",["Recommend a book"]);
    if(/\b(reading order|series order|read in order|pale strand|what comes next|what book comes after|which book is first)\b/.test(t) && (!matches.length||matches.some(function(x){return x.s||x.id==="the-pale-strand-collectors-edition";}))){
      return response("The Pale Strand reading order is:\n1. A Wolf Remembers\n2. The Cost of Love\n3. The Great War\n4. The Aftermath (in the Collector's Edition).\n\n"+list(byGenre("series")),["A Wolf Remembers","The Cost of Love","The Great War","The Pale Strand: Collector's Edition"]);
    }
    if(/\b((last|previous|past) months?|november|october)\b/.test(t) && /\b(book|offer|discount|deal|pick|month)\b/.test(t))return response("Last month's offer is over. I only keep track of the current one. "+monthlyOffer()+" Details: "+S+"month.html",["Book of the Month","Get a discount"]);
    if(/\b(book of the month|botm|featured book|this month)\b/.test(t))return response(monthlyOffer()+" The monthly personal code arrives by email on the first of the month. One code per order; the Book of the Month offer replaces the regular 5%, not stacks with it. For the current title and any later month's published offer, see: "+S+"month.html",["Get a discount","Recommend a book"]);
    if(/\b(discount|coupon|promo code|member code|save money|cheaper|member discount|reader list benefits|mailing list benefits)\b/.test(t))return readerBenefits();
    if(/\b(unsubscribe|opt out|stop emails|leave the list)\b/.test(t))return response("Use the unsubscribe link in a reader-list email, or contact Bridgit: "+S+"contact.html");
    if(/\b(newsletter|reader list|mailing list|email list|subscribe|sign up|sign me up|join|joining|member|membership|become a member)\b/.test(t))return response("Smart move. The reader list is free: 5% off every ebook you buy direct, a Book of the Month discount, and an email when a new book drops. No spam, never shared, and you can leave any time. Join here: "+S+"join.html",["Book of the Month","Recommend a book"]);
    if(/\b(song|songs|music|listen|sing|singer|album|youtube|music video|duet|damien mcbride)\b/.test(t))return response("Ryder Kane, Kira Vane and Damien McBride have a music catalog of their own. Listen through the website music player: "+S+"index.html",["Recommend a book","Ask about Milo"]);
    if(/\b(contact|email|message the author|talk to bridgit)\b/.test(t))return response("Bridgit's contact details are here: "+S+"contact.html");
    if(/\b(review|leave a review|rating)\b/.test(t))return response("Reviews make an author's day. Mine too, but apparently my own review would be a conflict of interest. "+S+"review.html"+(b?"?book="+b.id:""));
    if(/\b(who is bridgit|about bridgit|who wrote|the author)\b/.test(t))return response("Bridgit McKinney writes paranormal romance, mythology, dark fantasy and more. Meet the author: "+S+"about.html",["Recommend a book"]);
    var chat=chatter(t); if(chat) return chat;
    if(/\b(your wife|your mate|your kids|your children|your offspring|fourteen children|how many kids|how many children|diapers|parenthood|babysitter)\b/.test(t))return response(pick(["Fourteen children. Three litters. I love every one of them, and I'd still like five uninterrupted minutes to finish a biscuit.","I asked for a family. The Moon Goddess apparently interpreted that as a request for an entire pack. My mate is a saint for putting up with me."]),["Tell me about the Moon Goddess","Recommend a book"]);
    if(/\b(moon goddess|goddess sent you|vacation|day off|your job|your boss)\b/.test(t))return response(pick(["The Moon Goddess is responsible for the mate bond, and I am responsible for trying to talk her out of her more alarming ideas. It rarely works.","She calls it divine wisdom. I call it a very long staff meeting with no refreshments. And no, the vacation request has not been approved."]),["Tell me about your children","Recommend a book"]);
    if(/^(who are you|what are you|what are you exactly|what is your name|your name|ask about milo|are you real|are you ai|are you an ai|are you a bot|tell me about yourself)$/.test(t))return response("I'm Alpha Milo: husband, a father, and the Moon Goddess's overworked assistant. On this website I'm a programmed book guide, not a live AI model. I can remember the book we're discussing and help you find your next read.",["Tell me about your children","Tell me about the Moon Goddess","Recommend a book"]);
    if(/\b(how are you|are you okay|how is your day|how s your day)\b/.test(t))return response(pick(["Entirely fine, except for the divine employment policies and endless newsletters. How about a book to take our minds off it?","I have not been assigned any catastrophes today. This is deeply suspicious."]),["Ask about Milo","Recommend a book"]);
    if(/\b(love you|you are funny|you re funny|you are cute|you re cute)\b/.test(t))return response("Finally, some appreciation. I shall request that it be entered in my performance review.",["Recommend a book","Ask about Milo"]);
    if(/^(yes|yeah|yep|sure|please|okay|ok|sounds good|absolutely)$/.test(t)){
      if(oldPending==="preview")return preview(b);
      if(oldPending==="format")return buying(b,"");
      if(oldPending==="choose"||oldPending==="recommend")return response("Give me a little more to work with, human.",ctx.choices.length?ctx.choices.map(function(id){return getBook(id).t;}):["Werewolves","Greek gods","Dragons","Western romance","Something funny"]);
      return response("Wonderful. What would you like to do next?",b?bookButtons():["Recommend a book","Ask about Milo"]);
    }
    if(/^(no|no thanks|not really|nope)$/.test(t)){ctx.pending="recommend";return response("Fair enough. No divine coercion here. Would you prefer a different book or something else?",["Recommend another book","The music","Ask about Milo"]);}
    var ordinal=/^(?:the )?(first|second|third|1|2|3)(?: one| book)?$/.exec(t);
    if(ordinal && ctx.choices.length){var index={first:0,second:1,third:2,"1":0,"2":1,"3":2}[ordinal[1]];if(ctx.choices[index])matches=[getBook(ctx.choices[index])];}
    if(matches.length>1){ctx.choices=matches.map(function(x){return x.id;});ctx.pending="choose";return response("That could refer to more than one book. Which one did you mean?",matches.map(function(x){return x.t;}));}
    if(matches.length===1){b=matches[0];setBook(b);}
    if(/\b(recommend another|something different|another book|different book|surprise me|pick one|recommend a book|suggest|what should i read|which book|what book)\b/.test(t)||(!matches.length && genre))return recommend(t,/\b(another|different)\b/.test(t));
    if(isFree || /^(read it|read a sample|show me a sample)$/.test(t))return preview(b);
    if(isBuy || oldPending==="format" && /^(ebook|e book|paperback|hardcover|hardback|print|physical)$/.test(t))return buying(b,t);
    if(b && b.id==="second-chances" && /\b(handsome|good looking|attractive)\b/.test(t))return response("Draven? Cassidy certainly has reason to think so. He is a tall, formidable Alpha with a rather unfortunate introduction to his mate. I have no intention of boosting his ego further. "+link(b),bookButtons());
    if(b && /\b(character|characters|who is|who are|handsome|hero|heroine|main character|tell me more|about him|about her|about them)\b/.test(t))return response(profile(b)+"\n"+link(b),bookButtons());
    if(b && /\b(ending|dies|die|death|spoiler|what happens at the end)\b/.test(t))return response("The Moon Goddess may meddle with fate, but I don't ruin endings. Here is the spoiler-free description: "+link(b),bookButtons());
    if(b && /\b(fun(ny)?|dark|romance|spicy|steamy|standalone|series|about|plot|story|what is it|tell me)\b/.test(t)||matches.length===1){
      ctx.pending="preview";return response(b.t+" — "+b.d+"\n\n"+link(b)+"\nWould you like to read a sample?",bookButtons());
    }
    if(/\b(steamy|spicy|dark|newest|new release|latest)\b/.test(t))return recommend(t,false);
    if(/\b(audiobook|audio book|audible)\b/.test(t))return response("Please check the current formats on the book's page or ask Bridgit: "+S+"contact.html");
    ctx.asked++;
    var dodge=pick([
      "Hmm. I'm not certain about that one. It went straight over my ears. Say it another way? Or ask me about my fourteen children. I have endless material.",
      "I'm not certain. The Moon Goddess didn't put that in my training manual, and she left out a lot. Try me on books, werewolf lore, or my very chaotic home life.",
      "I'm not certain about that, and I'm a simple book wolf. Ask me about mate bonds, Greek gods, my family, or what to read next.",
      "You've stumped me, and I've survived fourteen children. I'm not certain of the answer. Impressive. Want to try a different question?",
      "I'm going to be honest: I'm not certain. But I do know a great book for a cold night. Want one?",
      "I'm not certain. That's above my pay grade, and my pay grade is one cookie. Ask me something about the books or the pack."
    ]);
    if(!dodge) dodge="I don't have that one. Ask me about the books, werewolf lore, or my family.";
    if(ctx.asked>=3) dodge+="\nIf it's something only Bridgit can answer, she reads every message: "+S+"contact.html";
    return response(dodge,b?bookButtons():["Recommend a book","Tell me about your children","Book of the Month","The music"]);
  }

  // Cloudflare Turnstile bot check: one fresh token per message. Usually invisible.
  var tsHolder = null, tsWidgetId = null;
  function loadTurnstile() {
    return new Promise(function (resolve, reject) {
      if (window.turnstile) return resolve();
      var s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true; s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("turnstile-load")); };
      document.head.appendChild(s);
    });
  }
  function getToken() {
    return loadTurnstile().then(function () {
      return new Promise(function (resolve, reject) {
        var done = false;
        var timer = setTimeout(function () { if (!done) { done = true; reject(new Error("turnstile-timeout")); } }, 20000);
        function ok(t) { if (!done) { done = true; clearTimeout(timer); resolve(t); } }
        function bad() { if (!done) { done = true; clearTimeout(timer); reject(new Error("turnstile-failed")); } }
        try {
          if (!tsHolder) {
            tsHolder = document.createElement("div");
            tsHolder.style.cssText = "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:100000";
            document.body.appendChild(tsHolder);
          }
          if (tsWidgetId !== null) { try { turnstile.remove(tsWidgetId); } catch (e) {} tsWidgetId = null; }
          tsHolder.textContent = "";
          tsWidgetId = turnstile.render(tsHolder, { sitekey: TURNSTILE_SITE_KEY, appearance: "interaction-only", callback: ok, "error-callback": bad, "expired-callback": bad });
        } catch (e) { bad(); }
      });
    });
  }
  // Ask the AI. Resolves with reply text, or null if anything goes wrong (then the script answers).
  function askAI(text) {
    if (!USE_AI || !window.fetch || !window.Promise) return Promise.resolve(null);
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, AI_TIMEOUT_MS);
    var giveUp = new Promise(function (resolve) { setTimeout(function () { resolve(null); }, AI_TIMEOUT_MS + 500); });
    var attempt = getToken().then(function (token) {
      return fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },  // simple request: no CORS preflight
        body: JSON.stringify({ sessionId: getSession(), message: text.slice(0, MAX_LEN), page: location.pathname, ts: Date.now(), turnstileToken: token }),
        signal: ctl ? ctl.signal : undefined, credentials: "omit", referrerPolicy: "origin"
      });
    }).then(function (res) {
      if (!res.ok) return null;
      return res.json().then(function (d) {
        var r = d && typeof d.reply === "string" ? d.reply.trim() : "";
        return r ? r.slice(0, 2000) : null;
      }, function () { return null; });
    }).catch(function () { return null; });
    return Promise.race([attempt, giveUp]).then(function (r) { clearTimeout(timer); return r; });
  }

  function sendMsg() {
    var text = input.value.trim();
    if (!text || busy) return;
    if (Date.now() - lastSent < MIN_GAP_MS) return;
    busy = true; send.disabled = true; lastSent = Date.now();
    Array.prototype.forEach.call(log.querySelectorAll(".milo-chips"), function(w){w.remove();});
    var clipped = text.slice(0, MAX_LEN);
    var guarded = policyDecision(text,normalize(text));
    input.value = ""; add("user", guarded ? "[Private or restricted message omitted]" : clipped);
    var typing = add("bot", "\u2026");
    function finish(r, src) {
      typing.remove();
      var el = add("bot", r.text);
      try { el.setAttribute("data-src", src); } catch (e) {}
      if (r.buttons && r.buttons.length) chips(r.buttons);
      busy = false; send.disabled = false; input.focus();
    }
    function local() { var r; try { r = guarded || answer(clipped); } catch (e) { r = {text:MENU,buttons:CHIPS}; } return r; }
    // Safety first: private or restricted messages are answered on the page and never sent anywhere.
    // Offers and prices change monthly: always answer these from the website's own current facts, never the AI.
    var factQ = /\b(book of the month|botm|this month|last month|next month|monthly (book|pick|offer|deal)|featured book|discounts?|coupons?|promo|codes?|sales?|deals?|percent|price|prices|cost|how much|cheaper|save money|join|sign ?up|subscribe|unsubscribe|reader list|mailing list|email list|newsletter|members?hip|vote|voting)\b|%/i.test(text);
    if (guarded || !USE_AI || factQ) { setTimeout(function () { finish(local(), "rules"); }, 500 + Math.random() * 400); return; }
    askAI(clipped).then(function (reply) {
      if (reply) finish({text: reply, buttons: []}, "ai");
      else finish(local(), "script");
    });
  }


  // Quick buttons under the greeting.
  var CHIPS = ["What are you working on today?", "Tell me about your children", "Tell me a joke", "Recommend a book", "The music"];
  function chips(items) {
    var w = document.createElement("div"); w.className = "milo-chips";
    (items || CHIPS).forEach(function (c) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = c;
      b.addEventListener("click", function () { if (busy) return; input.value = c; w.remove(); sendMsg(); });
      w.appendChild(b);
    });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }

  btn.addEventListener("click", function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) { if (!log.children.length) greet(); input.focus(); }
  });
  panel.querySelector("#milo-x").addEventListener("click", function () { panel.classList.remove("open"); });
  panel.querySelector("#milo-new").addEventListener("click", function () { if (busy) return; resetSession(); clearContext(); log.textContent = ""; greet(); });
  send.addEventListener("click", sendMsg);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); sendMsg(); } });
})();
