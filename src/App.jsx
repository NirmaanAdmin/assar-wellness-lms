
import { useState, useEffect, useRef, useCallback } from "react";

// ─── COURSE DATA ──────────────────────────────────────────────────────────────
const COURSE_RAW = '[{"id":"M0","num":"00","title":"Orientation \u2014 Before You Begin","color":"#C97B2A","bg":"#FBF0E2","hours":2,"theme":"Who this course is for, and what it asks of you","overview":"This module is not content. It is a threshold. Before a practitioner can hold space for another mother, she must understand what kind of work she is entering \u2014 and what it will ask of her personally. This opening module establishes the learning contract, the self-assessment baseline, and the inner preparation required before any technical knowledge begins.","units":[{"id":"M0-U1","title":"The learning contract","type":"reflection","dur":30,"content":"This course does not produce a certificate. It produces a practitioner. The distinction matters. A certificate is an outcome. A practitioner is a state of being \u2014 one that requires not just knowledge but integration, not just skill but embodiment. You will be asked, throughout this course, to practise what you are learning \u2014 not as homework, but as the actual mechanism of learning. The inner work and the technical training are not separate tracks. They are the same track.","practice":"Write a single paragraph \u2014 handwritten if possible \u2014 answering: What is the most unresolved thing you are carrying from your own maternal lineage? Do not show this to anyone. Date it. Seal it. You will return to it at the end of the course.","scripture":"Taittiriya Upanishad 1.11 \u2014 Matrudevo Bhava \u2014 Let your mother be your deity. The practitioner must first understand what she received before she can offer what others need.","science":"Epigenetic transmission studies (Meaney et al., 2001; Szyf et al., 2008) \u2014 maternal experience alters gene expression across generations, confirming the scriptural understanding in biological terms."},{"id":"M0-U2","title":"Self-assessment: your own pregnancy relationship","type":"assessment","dur":45,"content":"A practitioner who has not examined her own relationship to pregnancy, birth, motherhood, and lineage will unconsciously project that unexamined material onto the mothers she works with. This is not a disqualifying condition \u2014 it is a universal one. What matters is awareness. This unit guides you through a structured self-assessment across five domains: your own birth story, your mother\u2019s experience of your pregnancy, your relationship with the concept of lineage, your personal sadhana history, and your current relationship with the female body.","practice":"Complete the five-domain self-assessment questionnaire. Score yourself in each domain not on knowledge but on integration \u2014 how much of what you know have you actually metabolised? Areas scoring below 3/5 become your personal learning priorities for this course.","scripture":"Brihadaranyaka Upanishad 4.3.21 \u2014 Atmanam viddhi \u2014 Know the self. The practitioner who does not know herself cannot guide another\u2019s knowing.","science":"Countertransference in somatic therapy (Levine, 1997; van der Kolk, 2014) \u2014 the therapist\u2019s unresolved somatic material activates in the clinical relationship. Same principle applies in all healing relationships."},{"id":"M0-U3","title":"How to use this course","type":"orientation","dur":20,"content":"Each module follows a four-layer structure: Roots (scriptural and historical foundation), Science (the empirical correlate), Technician (the practical application in sessions), and Sadhana (the practitioner\u2019s own practice assignment). You cannot skip layers. The course is designed so that each layer activates the next. Reading the science without the roots produces a reductive practitioner. Practising the sadhana without the roots produces an uninformed one. All four layers together produce someone who can hold the space with authority, humility, and genuine care.","practice":"Set up your practitioner journal \u2014 a dedicated notebook, not a digital file. Date every entry. This journal travels through the course with you and becomes the foundation of your supervision record in practice.","scripture":"Chandogya Upanishad 6.1.3 \u2014 By knowing one thing, all things become known. The course is structured as nested knowing \u2014 each module unlocks the depth of the previous one.","science":"Adult learning theory (Kolb, 1984) \u2014 experiential learning cycle: concrete experience \u2192 reflective observation \u2192 abstract conceptualisation \u2192 active experimentation. This course is designed on Kolb\u2019s cycle, not on information transfer."}]},{"id":"M1","num":"01","title":"Roots \u2014 The Scriptural Foundation","color":"#854F0B","bg":"#FBF0E2","hours":8,"theme":"What the tradition knew, how it knew it, and why it still holds","overview":"Before a practitioner can work with the knowledge, she must understand where it comes from \u2014 not as mythology, but as systematic observation recorded over millennia. This module traces the complete scriptural genealogy of Garbha Sanskar: from the Atharvaveda through Charaka and Sushruta, through the Puranic stories and into the Dharmashastras. The goal is not memorisation. It is the felt sense that this knowledge is not borrowed from another culture. It was always here.","units":[{"id":"M1-U1","title":"The Atharvaveda and the first understanding of the womb","type":"lecture","dur":60,"content":"The Atharvaveda (approximately 1200\u20131000 BCE) contains the earliest systematic hymns related to pregnancy, fertility, and the protection of the developing child. Hymns in Kanda 3 and Kanda 14 address the garbha (womb/foetus) directly \u2014 not as a medical subject but as a sacred one. The rishi understood the womb as a site of cosmic convergence: the atma arriving, the mother as the holding vessel, the lineage as the field into which the soul descends. This is not mythology. It is systematic phenomenological observation, recorded in the only language available to the observer at the time: poetry and prayer.","practice":"Read Atharvaveda 3.23 in Sanskrit if possible, transliterated if not. Sit with the sound before reading the translation. Notice what the sound communicates that the translation loses.","scripture":"Atharvaveda 3.23, 6.11, 14.2 \u2014 Direct hymns addressing conception, foetal protection, and the mother\u2019s role. Cross-reference with Rigveda 10.85 (the Vivah Sukta).","science":"Acoustic prenatal development (Hepper, 1991; Moon et al., 2013) \u2014 the fetus begins responding to sound from 16\u201318 weeks. Maternal voice is neurologically registered differently from external sounds by 28 weeks."},{"id":"M1-U2","title":"Charaka Samhita and Sushruta Samhita \u2014 the Ayurvedic framework","type":"lecture","dur":90,"content":"The Charaka Samhita (circa 600 BCE) devotes an entire section \u2014 Sharira Sthana \u2014 to the formation of the embryo, the role of the mother\u2019s mental state, and the specific regimens required during each trimester. Chapter 3 describes how the garbhini (pregnant woman) is simultaneously two people. Chapter 4 introduces Dauhrdya \u2014 the desires of the pregnant woman as the voice of the forming child. Sushruta Samhita\u2019s Sharira Sthana describes the transmission of the mother\u2019s psychological states through what it calls manodoshaja \u2014 mind-born disorders that transmit to the foetus.","practice":"Study the Garbhini Paricharya in Charaka Samhita Sharira Sthana 8. Map each of the trimester recommendations against the 12 ASSAR sessions. Where is there a direct correspondence? Where is there a gap?","scripture":"Charaka Samhita Sharira Sthana 3\u20134, 8; Sushruta Samhita Sharira Sthana 2\u20133; Ashtanga Hridayam Uttara Sthana 1\u20132.","science":"HPA axis and fetal programming (Glover, 2011; O\u2019Connor et al., 2003) \u2014 maternal cortisol crosses the placental barrier from week 14. Charaka\u2019s manodoshaja transmission is now understood as cortisol-mediated fetal programming."},{"id":"M1-U3","title":"Puranic stories as case studies \u2014 Abhimanyu, Prahlad, Ashtavakra","type":"lecture","dur":60,"content":"Three Puranic accounts are phenomenological case studies in prenatal transmission. Abhimanyu learned warfare in the womb \u2014 specifically the chakravyuha entry technique, but not the exit, because Subhadra fell asleep. The story encodes that prenatal auditory learning is real, selective, and incomplete \u2014 exactly what neuroscience confirms. Prahlad received devotion from Narada while in the womb. Ashtavakra corrected his father\u2019s Vedic recitation from the womb \u2014 encoding that the prenatal mind is not passive.","practice":"Choose one of the three stories. Retell it in your own words not as mythology but as a clinical case history, in language a modern mother would understand. This becomes a storytelling tool in Session 1.","scripture":"Mahabharata, Dronparva (Abhimanyu); Bhagavata Purana 7.7 (Prahlad\u2019s prenatal learning); Ashtavakra Gita prologue.","science":"Fetal memory and learning (DeCasper & Fifer, 1980; Granier-Deferre et al., 2011) \u2014 neonates preferentially respond to stories, music, and voices heard repeatedly in utero."},{"id":"M1-U4","title":"Garbhadhana Samskara and the 16 samskaras","type":"lecture","dur":75,"content":"The Dharmashastra tradition identifies 16 samskaras \u2014 sacred rites of passage from conception to death. The first, Garbhadhana, establishes that the intention and inner state of the parents at conception is determinative. The third, Pumsavana, addresses the developing consciousness directly. The fourth, Simantonnayana, involves the father and community in the mother\u2019s emotional nourishment \u2014 encoding that the mother cannot do this alone. Each samskara is a technology, not merely a ritual.","practice":"Research which of the 16 samskaras are still practised in the communities your mothers come from. Where have they been lost? Where have they been retained but emptied of meaning? This gap is exactly what ASSAR addresses.","scripture":"Manusmriti 2.16\u20132.67; Grihyasutras (Ashvalayana, Paraskara); Sushruta Samhita\u2019s description of Pumsavana in clinical detail.","science":"Paternal behaviour and fetal outcomes (Feldman, 2007; Ramchandani et al., 2005) \u2014 paternal stress during pregnancy is independently associated with child developmental outcomes."},{"id":"M1-U5","title":"Geography and lineage \u2014 why Ahmedabad and Gujarat matter","type":"lecture","dur":45,"content":"Gujarat sits at one of the great meeting points of Indian civilisational history: the Indus Valley tradition (Lothal, Dholavira), the Saraswati river corridor, the Shaivite and Vaishnava synthesis, and the Jain understanding of ahimsa as a medical principle. The urban Gujarati mother of today carries this lineage in her body whether she knows it or not. The Swaminarayan tradition\u2019s systematic attention to prenatal ethics and the mother\u2019s inner state is the most recent expression of a thread that runs 5,000 years deep in this soil.","practice":"Visit (physically or virtually) one of: Lothal archaeological site, Sidi Saiyyed Mosque, or Swaminarayan Akshardham. Write one page in your practitioner journal: what does this place know about continuity across time?","scripture":"Lothal excavations (2600\u20131900 BCE) \u2014 evidence of sophisticated collective wellbeing. Cross-reference with Valmiki Ramayana\u2019s description of Ayodhya\u2019s urban design.","science":"Cultural epigenetics (Yehuda & Lehrner, 2018) \u2014 trauma and resilience both transmit epigenetically across generations. Geographical and civilisational identity is encoded in the body."}]},{"id":"M2","num":"02","title":"Prana, Energy Medicine & the Subtle Body","color":"#3C3489","bg":"#EEEDFE","hours":8,"theme":"The science and practice of what cannot yet be fully measured","overview":"This module addresses the most challenging intersection in the practitioner\u2019s training: the territory where the ancient framework speaks with complete confidence about phenomena that modern science is only beginning to instrument. The subtle body \u2014 pancha kosha, nadi system, chakra framework \u2014 is not a metaphor. It is a map of a real system, developed through introspective observation over millennia.","units":[{"id":"M2-U1","title":"Pancha Kosha \u2014 the five-body model and its application to pregnancy","type":"lecture","dur":75,"content":"The Taittiriya Upanishad describes the human being as five nested sheaths (koshas): Annamaya (physical-food body), Pranamaya (vital-breath body), Manomaya (mental-emotional body), Vijnanamaya (intellective body), and Anandamaya (bliss-causal body). Pregnancy occurs simultaneously across all five koshas. Garbha Sanskar works at the Pranamaya and Manomaya kosha levels specifically. The practitioner must be able to identify which kosha a mother is working in at any given session moment.","practice":"For one week, before each meal (Annamaya work), before each breath practice (Pranamaya work), and before each journaling session (Manomaya work), pause and notice which kosha you are entering. Record observations. This is the foundational awareness that allows you to read a mother\u2019s kosha state in session.","scripture":"Taittiriya Upanishad 2.1\u20132.5; Vivekachudamani of Adi Shankaracharya (verses 151\u2013214) for the most precise classical analysis.","science":"Psychoneuroimmunology (Ader, 2007) \u2014 the interaction between psychological state, nervous system, and immune function establishes that the mental body is not metaphorical. Cytokine signalling is the biological correlate of the Manomaya-Pranamaya kosha interface."},{"id":"M2-U2","title":"Prana Vidya \u2014 the five pranas and their role in pregnancy","type":"lecture","dur":60,"content":"The Prashna Upanishad identifies five primary prana vayu: Prana (inward-moving, heart-chest), Apana (downward-outward, pelvic floor), Samana (equalising, digestive centre), Udana (upward-moving, throat-head), and Vyana (pervasive circulation). In pregnancy, Apana vayu requires specific attention: it governs downward elimination and \u2014 critically \u2014 is the prana responsible for birth itself. Premature Apana activation through excessive fear, physical strain, or specific pranayamas is classically understood to be a factor in preterm labour.","practice":"Spend five days observing your own Apana vayu: its quality during elimination, during emotional release, during moments of fear, and during surrender. Map what activates it versus what grounds it.","scripture":"Prashna Upanishad 3.1\u20133.12; Charaka Samhita Sharira Sthana 7 (clinical application in pregnancy); Hatha Yoga Pradipika 2.41\u20132.44.","science":"Pelvic floor neuromuscular function (B\u00f8 et al., 2015) \u2014 apana vayu maps onto the function of the pelvic floor musculature and pudendal nerve system. Fear-based pelvic floor contraction is a documented factor in obstructed labour (Gaskin, 2003)."},{"id":"M2-U3","title":"Nadi system, Ida-Pingala-Sushumna, and prenatal application","type":"lecture","dur":60,"content":"Classical yoga texts describe 72,000 nadis through which prana flows, of which three are primary: Ida (lunar, left, feminine, cooling), Pingala (solar, right, masculine, heating), and Sushumna (central). In pregnancy, practices emphasise Ida activation and avoid strong Pingala stimulation. Strong heat-generating practices (kapalabhati, vigorous Ujjayi) are classically contraindicated \u2014 and are also clinically contraindicated for the same physiological reason: core temperature elevation poses risk to the fetus.","practice":"Practise alternate nostril breathing (Anulom Vilom) for 10 minutes daily for two weeks, paying attention to the difference in sensation between left and right nostril breath. The physiological difference is measurable and you will feel it.","scripture":"Shiva Samhita 2.1\u20132.14; Hatha Yoga Pradipika 4.17\u20134.20; Shat Chakra Nirupana.","science":"Nasal laterality and autonomic function (Shannahoff-Khalsa, 2007) \u2014 alternating nasal dominance cycles correlate with alternating hemispheric dominance. Left nostril dominance correlates with parasympathetic activation. The Ida-Pingala model is a functional description of nasal laterality effects on the ANS."},{"id":"M2-U4","title":"Sound as medicine \u2014 mantra, nada, and the physics of resonance","type":"lecture","dur":75,"content":"Nada Brahma \u2014 the universe is sound. The Sama Veda, the most musical of the four Vedas, establishes that specific sound frequencies have specific physiological effects. The Nada Yoga tradition (Gandharva Veda as the upa-veda of Sama Veda) maps raga to time of day, season, and physiological state with the precision of a pharmacopoeia. A raga is not a mood. It is a frequency pattern with a documented physiological profile. Raga Yaman (prescribed for evening in the ASSAR programme) creates conditions for the parasympathetic nervous system to activate.","practice":"For one week, play Raga Yaman for 20 minutes at dusk \u2014 exactly as you will prescribe to the mothers. Record physiological and emotional observations each day. On day 7, listen to Raga Bhairav (morning raga) instead and compare the somatic effect.","scripture":"Natya Shastra of Bharata Muni (chapters on rasa and physiological effects); Brihaddeshi of Matanga Muni on raga classification; Sangita Ratnakara of Sharngadeva.","science":"Music and autonomic nervous system (Bernardi et al., 2006; Koelsch, 2014) \u2014 specific musical elements produce measurable autonomic effects. Indian classical ragas designed for evening show consistent parasympathetic activation in controlled studies. Prenatal music exposure: Partanen et al. (2013), Journal of Neuroscience."},{"id":"M2-U5","title":"Pranic healing \u2014 energy medicine in clinical and traditional context","type":"lecture","dur":60,"content":"Pranic healing as systematised by Master Choa Kok Sui draws from the same foundational understanding as classical Prana Vidya. In the context of Garbha Sanskar, the practitioner must understand: (1) the human biofield is measurable (SQUID magnetometry, biophoton emission studies); (2) the maternal biofield significantly overlaps with the foetal biofield in pregnancy; (3) the emotional state of the mother alters the field in ways that are now instrumented. This is not faith. It is physics.","practice":"Spend three days practising simple biofield awareness: place your hand 5\u201310cm above your own forearm and move it slowly. Notice temperature variations, tingling, resistance. Record what you notice without judging its significance.","scripture":"Yoga Vasistha (Nirvana Prakarana, 6.2) on the nature of the universal prana field; Taittiriya Upanishad 2.2 on Prana as the fundamental substrate of all form.","science":"Human biofield science (Rubik et al., 2015, Global Advances in Health and Medicine) \u2014 systematic review including SQUID magnetometry studies; biophoton emission (Popp, 1992); maternal-foetal heart rate synchrony (Van Leeuwen et al., 2009)."}]},{"id":"M3","num":"03","title":"Psychosomatic Psychotherapy \u2014 The Clinical Ground","color":"#0F6E56","bg":"#E1F5EE","hours":10,"theme":"How the body holds what the mind cannot say","overview":"This is the module most practitioners underestimate and most need. The psychosomatic framework is not an add-on to spiritual work \u2014 it is the mechanism by which spiritual work becomes embodied rather than conceptual. Without clinical grounding, a practitioner doing deep emotional work with pregnant mothers is operating without a safety net.","units":[{"id":"M3-U1","title":"The soma speaks \u2014 body as primary intelligence","type":"lecture","dur":60,"content":"The body is not a vehicle for the mind. The body is a mind. This is the foundational shift in somatic psychotherapy \u2014 and it is also the Ayurvedic position, which has always understood sharira and manas as one system governed by the same doshic principles. Peter Levine\u2019s somatic experiencing framework, Bessel van der Kolk\u2019s body-based trauma work, and Pat Ogden\u2019s sensorimotor psychotherapy all confirm what the Charaka Samhita established 2,500 years ago: unprocessed experience does not disappear. It lives in the body until it is met, metabolised, and released.","practice":"Body mapping exercise: on a blank outline of the human body, mark where you hold tension, where you feel aliveness, where you feel numbness. This is your personal somatic map. You will return to it quarterly as a self-supervision tool.","scripture":"Charaka Samhita Sutra Sthana 1.55 \u2014 Sharira, manas, atma \u2014 these three are the tripod of life. The clinical model is already in the text; only the language is different.","science":"The Body Keeps the Score (van der Kolk, 2014); Somatic Experiencing (Levine, 1997); Polyvagal Theory (Porges, 2011) \u2014 the autonomic nervous system as the primary regulator of social engagement, safety, and threat."},{"id":"M3-U2","title":"Polyvagal theory \u2014 the nervous system as guide and gatekeeper","type":"lecture","dur":75,"content":"Stephen Porges\u2019 Polyvagal Theory identifies three autonomic states: ventral vagal (safe, socially engaged \u2014 the state in which real learning occurs), sympathetic activation (fight-flight), and dorsal vagal (shutdown, freeze). The practitioner\u2019s primary technical skill is reading which nervous system state the mother is in at any moment \u2014 and knowing how to bring her back to ventral vagal if she has been dysregulated. Every tool in the ASSAR programme is a nervous system regulation tool. The practitioner must understand it as such.","practice":"For two weeks, practise identifying your own nervous system state three times daily: morning, midday, evening. Use the three-state vocabulary: ventral (safe, present), sympathetic (activated, anxious), dorsal (heavy, flat). This is somatic reading, a clinical skill built through repetition.","scripture":"Mandukya Upanishad\u2019s three states of consciousness (jagrat, swapna, sushupti) map almost exactly onto Porges\u2019 three autonomic states. The practitioner\u2019s job is to help the mother access jagrat \u2014 full, embodied wakefulness.","science":"Polyvagal Theory (Porges, 2011); Porges & Dana (2018) Clinical Applications; Prenatal stress and ANS development (DiPietro, 2012) \u2014 maternal ANS state directly shapes fetal ANS development."},{"id":"M3-U3","title":"Window of tolerance and working with activated material","type":"lecture","dur":60,"content":"Daniel Siegel\u2019s Window of Tolerance describes the zone of arousal within which a person can process experience effectively \u2014 neither so under-aroused that nothing can be felt, nor so over-aroused that the system is overwhelmed. In pregnancy, the window narrows \u2014 hormonal changes make the emotional system more sensitive. The practitioner who does not understand this will inadvertently take mothers outside their window in Sessions 6, 7, or 10 \u2014 and cause harm rather than healing. Titration \u2014 working with small amounts of activated material at a time \u2014 is the practitioner\u2019s most important safety tool.","practice":"Identify three grounding tools you can offer a mother who becomes overwhelmed mid-session. Each must work through a different sensory channel: somatic (breath, touch), visual (point of focus), auditory (sound or mantra). Know these by reflex, not by thinking.","scripture":"Yoga Sutras of Patanjali 1.2 \u2014 Yogas chitta vritti nirodhah \u2014 yoga is the cessation of the fluctuations of the mind-field. The vrittis are not suppressed but gradually stilled through sustained practice.","science":"Window of Tolerance (Siegel, 1999; Ogden et al., 2006); Titration in somatic trauma work (Levine & Frederick, 1997); Prenatal anxiety and birth outcomes (Bhattacharya et al., 2020)."},{"id":"M3-U4","title":"Epigenetics and ancestral transmission \u2014 the science of what is inherited","type":"lecture","dur":75,"content":"Epigenetics \u2014 heritable changes in gene expression that do not involve changes to the DNA sequence \u2014 is the most significant scientific development for Garbha Sanskar in the last 30 years. Michael Meaney\u2019s work (2001) showed that maternal behaviour in rats alters stress-response gene expression across multiple generations. Rachel Yehuda\u2019s work on Holocaust survivor descendants (2015) showed that maternal PTSD transmits epigenetically. This is the scientific language for what the Dharmashastra tradition called kula dosha \u2014 lineage fault \u2014 and what the pitru tradition addressed through specific ritual technologies.","practice":"Research your own maternal lineage to three generations if possible. Identify one pattern \u2014 of fear, of silence, of strength \u2014 that appears across generations. Write it in your practitioner journal. Name it.","scripture":"Manusmriti 3.70\u20133.82 on pitru rina (the debt to ancestors) and its resolution; Bhagavata Purana 10.64 on ancestral karma; Garuda Purana on ancestral transmission.","science":"Meaney et al. (2001) Nature Neuroscience \u2014 maternal licking/grooming alters glucocorticoid receptor gene expression across generations; Yehuda et al. (2015) Biological Psychiatry \u2014 epigenetic transmission of Holocaust trauma; Szyf (2009)."},{"id":"M3-U5","title":"Holding the space \u2014 what it means clinically and spiritually","type":"practitioner_skill","dur":90,"content":"Holding the space, clinically, means: maintaining your own ventral vagal regulation regardless of what the mother brings; not merging with her distress; not prematurely reassuring or rescuing (which interrupts the processing); and knowing the difference between a pause that is productive and a pause that is dissociative shutdown. Holding the space in the tradition means: the practitioner is a clean vessel \u2014 she has done enough of her own work that the mother\u2019s material does not unconsciously activate the practitioner\u2019s unprocessed material.","practice":"Practise the following in any conversation this week: speak 30% less than you feel the urge to. Notice what happens in the other person when you leave more silence. Notice what happens in you. This single discipline \u2014 learning to be present without filling the space \u2014 is the most important technical skill you will develop in this course.","scripture":"Bhagavad Gita 2.47 \u2014 Karmanyeva adhikaraste ma phaleshu kadachana \u2014 your role is the action, not the outcome. The practitioner who is attached to the mother\u2019s transformation will collapse the holding space every time.","science":"Therapeutic presence (Geller & Greenberg, 2012); Non-verbal communication in healing relationships (Siegel, 2010) \u2014 the practitioner\u2019s own nervous system state is the primary therapeutic tool."}]},{"id":"M4","num":"04","title":"The Twelve Sessions \u2014 Technical Mastery","color":"#C97B2A","bg":"#FDF6EE","hours":10,"theme":"From understanding to skill \u2014 preparing to hold each session","overview":"This module is the practitioner\u2019s technical workshop. For each of the 12 sessions, the practitioner works through: the session\u2019s clinical and spiritual intention, the sequencing logic, the tools used and why, the counter-indicators, the adaptation framework, and the practitioner\u2019s own preparatory practice. This is not a script. It is the understanding from which genuine responsiveness emerges.","units":[{"id":"M4-U1","title":"Trimester 1 \u2014 Sessions 1\u20134: Sthapana","type":"practitioner_skill","dur":120,"content":"The four first-trimester sessions share one clinical intention: establishing safety, trust, and a preliminary practice architecture. Session 1 (Arrival) is not an intake; it is a ceremony. The difference between a clinical intake and a ceremonial opening is the difference between the mother engaging intellectually and engaging somatically. Sessions 2\u20134 build the three-channel daily practice: breath (Prana), touch (Sparsha), and sound (Shabda). These must be introduced in this order \u2014 breath grounds the body, touch establishes relationship with the womb, sound begins the direct communication channel to the child.","practice":"Role-play Session 1 with a colleague three times: once as a clinical intake, once as a ceremony, once as a blend. Record how you feel in your body in each version. The one where you feel most settled and present is the template for your actual Session 1.","scripture":"Taittiriya Upanishad 1.11.4 \u2014 the traditional guru-shishya relationship begins with the guru\u2019s dharma to establish the student\u2019s readiness. Session 1 is this establishment.","science":"Therapeutic alliance research (Wampold, 2015) \u2014 the quality of the therapeutic alliance is the single strongest predictor of outcome across all psychotherapy modalities. It is established in the first session or not at all."},{"id":"M4-U2","title":"Trimester 2 \u2014 Sessions 5\u20138: Bhavana","type":"practitioner_skill","dur":120,"content":"The second trimester sessions move from establishing safety to working with depth. The practitioner must shift register: from guide-who-introduces to guide-who-witnesses. Session 6 (Bhavana) and Session 7 (Kula) are the programme\u2019s most psychosomatically demanding sessions. The practitioner will encounter: suppressed grief about previous pregnancy loss; complicated relationships with the mother\u2019s own mother; ambivalence about motherhood; marital tensions; and occasionally, disclosure of trauma. The practitioner must know in advance: what to do if a mother discloses abuse, if a mother dissociates, what the referral pathway is.","practice":"Write your referral protocol: who are three mental health professionals in Ahmedabad you can refer to if a mother needs more support? What is your script for making that referral without communicating rejection? Have this ready before you enrol your first mother.","scripture":"Bhagavad Gita 4.34 \u2014 Approach a teacher with humility, questioning, and service. In Trimester 2 sessions the practitioner must receive the mother\u2019s depth with the humility of a student, not the authority of an expert.","science":"Trauma-informed care in pregnancy (Seng et al., 2009) \u2014 25% of pregnant women have a history of interpersonal trauma. Prenatal care that does not account for trauma history produces worse outcomes."},{"id":"M4-U3","title":"Trimester 3 \u2014 Sessions 9\u201312: Samarpan","type":"practitioner_skill","dur":120,"content":"The third trimester sessions must complete a specific arc: from power (Shakti) through surrender (Vairagya) through recognition of the arriving soul (Swagata) to completion (Samarpan). The pacing matters critically. Session 9 must not be attempted if significant unresolved material remains from Sessions 6 or 7. Session 12 (Samarpan) is the practitioner\u2019s greatest creative challenge: it must be entirely bespoke to this specific mother\u2019s journey. The practitioner should arrive at Session 12 with notes from all 11 previous sessions.","practice":"Write the closing ritual you would design for a hypothetical mother: second pregnancy after a first trimester loss; complicated relationship with her own mother; Session 7 most transformative; fearful of birth but increasingly connected to the Shakti framework. Write the Session 12 arc for this woman.","scripture":"Mundaka Upanishad 3.2.9 \u2014 Brahmaiva bhavati \u2014 the knower becomes the known. The Session 12 closing ritual aims for this: the mother who has engaged fully has herself become the teacher of what she knows.","science":"Termination in psychotherapy (Joyce et al., 2007) \u2014 therapeutic ending is not incidental but therapeutically active. A well-held ending produces integration that an abrupt ending destroys."},{"id":"M4-U4","title":"The post-birth session and the fourth trimester","type":"practitioner_skill","dur":60,"content":"The post-birth integration session is technically and emotionally the most complex session. The mother has been through a physical ordeal. Her hormones are in radical flux. The practitioner enters this session without an agenda \u2014 the mother teaches the practitioner what she experienced, and the practitioner listens, witnesses, and helps the mother place what she has been through in the context of the whole journey. The only specific technical content: the handover of the post-birth sadhana practice, in a form simple enough to survive sleep deprivation.","practice":"Interview three mothers who have given birth in the last year. Ask only: what do you wish someone had helped you understand in the first three months after birth? Bring their answers to your post-birth session preparation.","scripture":"Srimad Bhagavatam 10.8 (Yashodha and the infant Krishna) \u2014 the post-birth period as a time of cosmic recognition. The practitioner\u2019s role is to help the mother hold this recognition rather than lose it to exhaustion.","science":"Fourth trimester (Karp, 2002; Bergman, 2013); oxytocin, prolactin, and cortisol dynamics in the post-birth period (Feldman, 2017); postnatal depression screening and referral guidelines."}]},{"id":"M5","num":"05","title":"Mantra Shastra \u2014 Assigning Sound as Medicine","color":"#854F0B","bg":"#FBF0E2","hours":5,"theme":"The precision of sound \u2014 why each mantra is a specific prescription","overview":"This module addresses the practitioner\u2019s most responsibility-laden task: the assignment of a personal mantra to each mother and child in Session 4. A mantra is not a feel-good phrase. It is a sound-body with specific effects. The assignment of the wrong mantra is not neutral \u2014 it is a misprescription.","units":[{"id":"M5-U1","title":"Mantra as technology \u2014 bija, stotra, and dhyana mantra","type":"lecture","dur":60,"content":"Classical Mantra Shastra distinguishes three categories: Bija mantra (seed syllables \u2014 OM, HREEM, SHREEM, KLEEM \u2014 each with specific physiological and energetic effects), Stotra mantra (devotional hymns whose effects are cumulative through sustained repetition), and Dhyana mantra (visualisation-anchored mantras). For the ASSAR programme, the primary assignment in Session 4 is a Bija or simple Dhyana mantra. The complexity must be proportionate to where the mother is in her practice. A complex mantra improperly understood becomes a source of anxiety, not nourishment.","practice":"Learn and practise five bija mantras for 10 days each: OM (consciousness), HREEM (Mahamaya, shakti), SHREEM (abundance, Lakshmi), AIM (knowledge, Saraswati), KLEEM (attraction, integration). Record somatic observations during each 10-day period.","scripture":"Mantra Mahodadhi of Mahidhara (16th century); Saundarya Lahari of Adi Shankaracharya; Tantraloka of Abhinavagupta for the Kashmir Shaiva understanding of mantra as vibration of consciousness.","science":"Vagal nerve stimulation through vocalization (Porges, 2017) \u2014 humming, chanting, and specific vowel frequencies directly activate the ventral vagal complex. OM chanting specifically (Kumar et al., 2010, International Journal of Yoga) produces measurable deactivation of the limbic system."},{"id":"M5-U2","title":"Reading the mother \u2014 how to assign the right mantra","type":"practitioner_skill","dur":90,"content":"Mantra assignment in the classical tradition is based on: the student\u2019s prakriti (constitutional type), their primary dosha imbalance, their rashi (birth sign) if known, their sankalpa for this pregnancy, and the practitioner\u2019s intuitive reading of what quality of sound this mother and child require. The practitioner does not need to be a Jyotishi to make this assignment well. She needs to have spent enough time in the tradition that she can listen at the level of sound-resonance rather than intellectual preference.","practice":"Practise mantra reading with three people from your personal network. For each person: listen to how they speak \u2014 their natural pace, resonant frequency, habitual emotional tone. Based on this listening, choose one bija mantra. Give it without explanation. Ask them to practise for one week and report back.","scripture":"Guru Gita (from Skanda Purana) verses 149\u2013155 \u2014 the qualities the guru must embody before making a transmission. The mantra assignment is a transmission.","science":"Entrainment and interpersonal neurobiological synchrony (Siegel, 2010) \u2014 the practitioner\u2019s own nervous system state affects the patient\u2019s. A mantra assigned from a dysregulated practitioner carries the practitioner\u2019s dysregulation as part of its transmission."}]},{"id":"M6","num":"06","title":"Ethics, Boundaries & Organisational Practice","color":"#5F4B32","bg":"#F5EFE6","hours":5,"theme":"The practitioner as the face of ASSAR \u2014 holding the standard","overview":"This module exists because sacred work is not immune to the dynamics that damage all helping relationships. Boundaries, ethics, referral protocols, documentation, and the management of the practitioner\u2019s own wellbeing are not bureaucratic additions to spiritual work. They are the conditions that make sustained sacred work possible.","units":[{"id":"M6-U1","title":"Ethics in the healing relationship","type":"lecture","dur":60,"content":"The ethical principles governing the ASSAR practitioner draw from both the classical Yama-Niyama framework (Ahimsa \u2014 non-harm; Satya \u2014 truthfulness; Asteya \u2014 non-stealing; Brahmacharya \u2014 appropriate use of energy; Aparigraha \u2014 non-possessiveness) and modern therapeutic ethics (informed consent, confidentiality, dual relationships, referral obligations). The practitioner who understands that Yama-Niyama are not moral commandments but descriptions of what a clean relationship looks like will have no difficulty translating them into modern ethical practice.","practice":"Review your last three significant personal relationships through the lens of Yama-Niyama. Where is your practice strong? Where do you consistently fall short? The areas where you struggle personally are where you will need most vigilance professionally.","scripture":"Yoga Sutras of Patanjali 2.30\u20132.45 (the complete Yama-Niyama framework); Charaka Samhita Sutra Sthana 8 (the physician\u2019s oath \u2014 one of the earliest medical ethics codes in world history).","science":"Therapeutic ethics and boundary violations (Pope & Vasquez, 2016); Power dynamics in healing relationships (Zur, 2007); Ethical frameworks in complementary and alternative medicine (Ernst, 2009)."},{"id":"M6-U2","title":"Self-care, supervision, and the prevention of burnout","type":"practitioner_skill","dur":60,"content":"A practitioner working with pregnant women is working in one of the most emotionally charged fields in human experience. Birth, death, loss, identity transformation, ancestral pain \u2014 these arrive in the room, in the body of the mother, every session. The practitioner who does not have a robust personal sadhana, a regular supervision relationship, and a clear end-of-day closing practice will accumulate the material she absorbs. Secondary traumatic stress is not weakness. It is what happens when a sensitive person in a demanding role does not protect their own field.","practice":"Design your personal supervision protocol: identify one peer supervisor; schedule a minimum monthly supervision call; create a post-session closing ritual (three minutes of pranayama, a specific prayer, washing hands with intention) that signals to your nervous system that the session\u2019s material has been consciously put down.","scripture":"Bhagavad Gita 6.17 \u2014 Yuktahara viharasya \u2014 the person of yoga practises moderation in food, recreation, action, sleep, and wakefulness. The classical understanding of sustainability in demanding service is not martyrdom but intelligent self-care.","science":"Secondary traumatic stress in perinatal care providers (Leinweber & Rowe, 2010); Burnout in complementary health practitioners (Myers et al., 2012); Supervision as protective factor (Wheeler & Richards, 2007)."},{"id":"M6-U3","title":"Documentation, consent, and the ASSAR standard","type":"practitioner_skill","dur":60,"content":"Documentation is not a bureaucratic requirement. It is a clinical discipline that protects both mother and practitioner. The minimum documentation required: intake form and informed consent (signed before Session 1); session notes (written within 24 hours, kept for 7 years); referral records (if any external referral is made); and the post-birth session record. The informed consent must clearly state: what the programme is, what it is not, that it is not medical care, and what happens if the practitioner has concerns about safety.","practice":"Draft your ASSAR intake form and informed consent document. Have it reviewed by at least one legal or medical professional before using it clinically. Keep a copy of every signed consent form for a minimum of seven years.","scripture":"Charaka Samhita Sutra Sthana 9 (Dashavidha Pareeksha \u2014 the ten-fold examination before treatment) \u2014 the classical requirement for thorough assessment before any intervention.","science":"Record-keeping in complementary therapy (Professional Standards Authority, 2019); Informed consent in alternative medicine (Astin et al., 2000)."}]},{"id":"M7","num":"07","title":"The Practitioner\u2019s Own Sadhana","color":"#3C3489","bg":"#EEEDFE","hours":6,"theme":"You cannot transmit what you do not embody","overview":"This is the module that separates a technician from a practitioner. Everything taught in this course must first be lived by the person who will transmit it. This module establishes the practitioner\u2019s personal sadhana architecture: the daily practices that are not optional, not aspirational, but structural.","units":[{"id":"M7-U1","title":"The minimum daily practice","type":"sadhana","dur":60,"content":"The minimum daily practice for an ASSAR Garbha Sanskar practitioner consists of four components, totalling 30\u201345 minutes: (1) Pranayama \u2014 minimum 10 minutes, specifically Anulom Vilom and Bhramari; (2) Mantra \u2014 108 repetitions of your personal practice mantra; (3) Reading \u2014 minimum 10 minutes in a primary scripture; (4) Closing practice \u2014 5 minutes of sitting in the quality of presence you intend to bring to your sessions. This last component is the most important and the most commonly skipped.","practice":"Commit to this minimum practice for the remaining duration of this course (minimum 30 days). Track it in your practitioner journal without commentary or self-judgement. Simply: done or not done. At the end of 30 days, review the record. What does it tell you about your current capacity for consistency?","scripture":"Bhagavad Gita 6.35 \u2014 Abhyasena tu kaunteya, vairagyena cha grhyate \u2014 through practice and non-attachment, the mind is brought under discipline. The sadhana is not about achieving a state; it is about building the capacity to return.","science":"Habit formation and neuroplasticity (Duhigg, 2012; Lally et al., 2010) \u2014 consistent practice for 66 days on average produces automatic habit formation through neuroplastic consolidation."},{"id":"M7-U2","title":"Seasonal and trimester-aligned practice adjustments","type":"sadhana","dur":45,"content":"Ayurvedic Ritucharya (seasonal regimen) and the specific energetic qualities of each pregnancy trimester require corresponding adjustments in the practitioner\u2019s own practice. When primarily working with T1 mothers (Sthapana energy \u2014 grounding), the practitioner should emphasise earth-quality practices: slower pranayama, more restorative postures. When holding T3 mothers (Samarpan energy \u2014 surrender), her own practice should reflect that arc. The practitioner\u2019s sadhana and clinical work are one system.","practice":"Map the current season onto the Ayurvedic Ritucharya framework. Identify which dosha is currently elevated in the environment and in yourself. Adjust your sadhana accordingly for the next 30 days.","scripture":"Charaka Samhita Sutra Sthana 6 (Tasyashiteeya Adhyaya \u2014 seasonal regimen); Ashtanga Hridayam Sutra Sthana 3 (Ritucharya).","science":"Circadian and seasonal biology (Foster & Kreitzman, 2004) \u2014 seasonal light variation alters melatonin, cortisol, and serotonin rhythms in measurable ways. Ayurvedic Ritucharya is a seasonal chronobiological protocol."},{"id":"M7-U3","title":"Supervision, community, and the living tradition","type":"sadhana","dur":60,"content":"No practitioner works well in isolation. The tradition itself encodes this: the guru-shishya relationship, the satsang, the sangha are structural requirements of practice. For the ASSAR practitioner, community means: regular supervision (minimum monthly); a relationship with a teacher in the tradition; participation in the ASSAR monthly satsang for practitioners; and ongoing education \u2014 this course is the beginning of a learning relationship, not the end of one.","practice":"Identify your teacher in the tradition \u2014 the person whose depth and integrity you trust to challenge you when you are wrong and ground you when you are floating. If you do not yet have this relationship, name finding it as your primary professional development priority for the next 12 months.","scripture":"Mundaka Upanishad 1.2.12 \u2014 Tad vijnanartham sa gurumevabhigachchhet \u2014 to know that, approach a guru. The practitioner who believes she has arrived will not grow.","science":"Deliberate practice and expertise (Ericsson et al., 1993) \u2014 expertise is not acquired through experience alone but through structured, supervised, deliberately challenging practice with feedback."}]},{"id":"M8","num":"08","title":"Practicum \u2014 Supervised Practice & Certification","color":"#0F6E56","bg":"#E1F5EE","hours":4,"theme":"Knowledge becomes competence only through practice","overview":"This final module moves from learning to doing. Before a practitioner sees a paying client, she must have completed three supervised practice sessions reviewed by an ASSAR-designated supervisor. The certification is not a formality. It is the practitioner\u2019s own integrity agreement.","units":[{"id":"M8-U1","title":"The three supervised practice sessions","type":"practicum","dur":240,"content":"Three supervised practice sessions are required: Session 1 (Arrival & Sankalpa) \u2014 the foundational ceremonial opening; Session 6 (Bhavana \u2014 Emotional Field) \u2014 the most psychosomatically demanding mid-programme session; and Session 12 (Samarpan \u2014 Closing) \u2014 the most bespoke and creative session. These three represent the full range: holding a beginning, holding depth, and holding completion. Each session is observed or recorded (with consent) and reviewed with the supervisor in a structured debrief.","practice":"After each supervised session, write a reflective record within 24 hours covering: what worked, what you would change, where you felt most present, where you lost presence and what brought you back. This record is submitted to your supervisor and forms part of your certification portfolio.","scripture":"Charaka Samhita Sutra Sthana 15 (Upakalpaneeya Adhyaya) \u2014 the classical framework for clinical preparation: observing the teacher, assisting, practising under supervision, then practising independently. The sequence is non-negotiable.","science":"Deliberate practice in clinical training (Rousmaniere et al., 2017) \u2014 supervised practice with structured feedback produces greater competency gains than unsupervised experience."},{"id":"M8-U2","title":"Certification, commitments, and the ASSAR practitioner pledge","type":"ceremony","dur":30,"content":"The ASSAR Garbha Sanskar Practitioner Certification is conferred through a private ceremony \u2014 not of achievement but of commitment. The practitioner reads the ASSAR Practitioner Pledge aloud: to bring her full presence to every session; to continue her own sadhana and supervision; to refer when she is not equipped to hold what arises; to treat every mother as an independent sovereign, not a project; and to never stop learning.","practice":"Write your personal version of the pledge \u2014 in your own language, from your own understanding of why this work matters. This is not the institutional pledge; it is yours. It lives in your practitioner journal and is what you return to when the work becomes difficult.","scripture":"Bhagavad Gita 18.65 \u2014 Fix your mind on the highest, be devoted, be surrendered, bow. The practitioner\u2019s pledge is this: to keep the highest as the reference point, not one\u2019s own comfort or success.","science":"Professional identity formation in healing practitioners (Ronnestad & Skovholt, 2003) \u2014 commitment rituals and explicit statement of professional values are significantly associated with long-term practitioner resilience and ethical practice."}]}]';

const MODULES = JSON.parse(COURSE_RAW);

const TYPE_META = {
  lecture:           { bg: "#E6F1FB", color: "#185FA5", label: "Lecture" },
  reflection:        { bg: "#EEEDFE", color: "#3C3489", label: "Reflection" },
  assessment:        { bg: "#FBEAF0", color: "#72243E", label: "Assessment" },
  orientation:       { bg: "#F1EFE8", color: "#5F5E5A", label: "Orientation" },
  practitioner_skill:{ bg: "#E1F5EE", color: "#085041", label: "Practitioner Skill" },
  sadhana:           { bg: "#FBF0E2", color: "#854F0B", label: "Sadhana" },
  practicum:         { bg: "#FAEEDA", color: "#633806", label: "Practicum" },
  ceremony:          { bg: "#FBF0E2", color: "#C97B2A", label: "Ceremony" },
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function TypeBadge({ type }) {
  const m = TYPE_META[type] || { bg: "#F1EFE8", color: "#5F5E5A", label: type };
  return (
    <span style={{
      background: m.bg, color: m.color,
      border: `1px solid ${m.color}40`,
      padding: "2px 9px", borderRadius: 20,
      fontSize: 11, fontWeight: 500, letterSpacing: "0.04em",
      whiteSpace: "nowrap"
    }}>{m.label}</span>
  );
}

function ProgressRing({ pct, size = 36, color = "#C97B2A" }) {
  const r = (size - 4) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E8C98A" strokeWidth={3} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color}
        strokeWidth={3} strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.5s ease" }} />
    </svg>
  );
}

function UnitCard({ unit, completed, onComplete, moduleColor }) {
  const [open, setOpen] = useState(false);
  const isDone = completed.has(unit.id);

  return (
    <div style={{
      background: isDone ? "#F0FAF5" : "#fff",
      border: `1px solid ${isDone ? "#5DCAA5" : "#E5DDD0"}`,
      borderRadius: 10, marginBottom: 8, overflow: "hidden",
      transition: "border-color 0.2s"
    }}>
      <div onClick={() => setOpen(o => !o)} style={{
        padding: "12px 16px", cursor: "pointer",
        display: "flex", flexDirection: "column", gap: 6,
        background: isDone ? "#F0FAF5" : open ? "#FBF8F4" : "#fff",
        transition: "background 0.15s"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: "#999", fontWeight: 500, letterSpacing: "0.07em" }}>{unit.id}</span>
          <TypeBadge type={unit.type} />
          <span style={{ fontSize: 11, color: "#aaa", marginLeft: 2 }}>⏱ {unit.dur} min</span>
          {isDone && <span style={{ fontSize: 11, color: "#0F6E56", fontWeight: 500, marginLeft: "auto" }}>✓ Complete</span>}
        </div>
        <div style={{
          fontWeight: 500,
          color: isDone ? "#085041" : "#5F4B32",
          paddingRight: 24, lineHeight: 1.3,
          fontFamily: "'Crimson Pro', Georgia, serif",
          fontSize: 16
        }}>{unit.title}</div>
        <div style={{ fontSize: 11, color: "#bbb", alignSelf: "flex-end", marginTop: -4 }}>
          {open ? "▾" : "▸"}
        </div>
      </div>

      {open && (
        <div style={{ padding: "0 16px 16px" }}>
          {[
            { label: "SESSION CONTENT", text: unit.content, bg: "#FBF8F3", border: "#E5DDD0", lc: "#7A6A5A" },
            { label: "🕯 PRACTITIONER PRACTICE", text: unit.practice, bg: "#FBF0E2", border: "#E8C98A", lc: "#854F0B" },
            { label: "📜 SCRIPTURE REFERENCE", text: unit.scripture, bg: "#EEEDFE", border: "#AFA9EC", lc: "#3C3489" },
            { label: "🔬 SCIENCE REFERENCE", text: unit.science, bg: "#E6F1FB", border: "#85B7EB", lc: "#185FA5" },
          ].map(({ label, text, bg, border, lc }) => (
            <div key={label} style={{
              background: bg, border: `1px solid ${border}`,
              borderRadius: 8, padding: "12px 14px", marginTop: 10
            }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", color: lc, marginBottom: 7 }}>{label}</div>
              <p style={{ fontSize: 13.5, color: "#5F4B32", lineHeight: 1.72, margin: 0 }}>{text}</p>
            </div>
          ))}
          {!isDone && (
            <div style={{ textAlign: "right", marginTop: 10 }}>
              <button onClick={() => onComplete(unit.id)} style={{
                background: "transparent", border: "1px solid #5DCAA5",
                color: "#0F6E56", padding: "5px 16px", borderRadius: 20,
                fontSize: 12, cursor: "pointer", fontFamily: "inherit"
              }}>Mark complete ✓</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ModulePanel({ mod, completed, onComplete }) {
  const totalUnits = mod.units.length;
  const doneCount = mod.units.filter(u => completed.has(u.id)).length;
  const pct = Math.round((doneCount / totalUnits) * 100);

  return (
    <div className="module-panel" style={{ padding: "24px 28px", maxWidth: 820 }}>
      <div style={{
        background: mod.bg, borderLeft: `5px solid ${mod.color}`,
        borderRadius: 12, padding: "22px 24px", marginBottom: 20
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 46, fontWeight: 600, color: mod.color, lineHeight: 1 }}>{mod.num}</div>
            <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 22, fontWeight: 500, color: "#5F4B32", marginTop: 4, lineHeight: 1.2 }}>{mod.title}</div>
            <div style={{ fontSize: 13, color: mod.color, fontStyle: "italic", marginTop: 4 }}>{mod.theme}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <ProgressRing pct={pct} color={mod.color} />
            <div style={{ fontSize: 11, color: "#aaa" }}>{doneCount}/{totalUnits} done</div>
          </div>
        </div>
        <p style={{ fontSize: 14, color: "#7A6A5A", lineHeight: 1.72, marginTop: 14, maxWidth: 640 }}>{mod.overview}</p>
        <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
          {[`${mod.hours}h total`, `${totalUnits} units`, `${pct}% complete`].map(t => (
            <span key={t} style={{
              background: "rgba(255,255,255,0.65)", border: "1px solid rgba(0,0,0,0.1)",
              borderRadius: 20, padding: "3px 12px", fontSize: 12, color: "#5F4B32"
            }}>{t}</span>
          ))}
        </div>
      </div>
      <div>
        {mod.units.map(u => (
          <UnitCard key={u.id} unit={u} completed={completed} onComplete={onComplete} moduleColor={mod.color} />
        ))}
      </div>
    </div>
  );
}

function HomePanel({ completed, onSelectModule }) {
  const totalUnits = MODULES.reduce((s, m) => s + m.units.length, 0);
  const doneCount = MODULES.reduce((s, m) => s + m.units.filter(u => completed.has(u.id)).length, 0);
  const totalHours = MODULES.reduce((s, m) => s + m.hours, 0);
  const pct = Math.round((doneCount / totalUnits) * 100);

  return (
    <div className="home-panel" style={{ padding: "28px 32px", maxWidth: 860, overflowY: "auto" }}>
      <div style={{ background: "#fff", border: "1px solid #E5DDD0", borderRadius: 14, padding: "26px 30px", marginBottom: 22 }}>
        <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 28, fontWeight: 500, color: "#5F4B32", lineHeight: 1.2, marginBottom: 8 }}>
          Before you can hold a mother in her sacred work,<br />you must first have held yourself.
        </div>
        <p style={{ fontSize: 14, color: "#7A6A5A", lineHeight: 1.72, maxWidth: 620 }}>
          A 48-hour self-paced certification in the roots, clinical science, and living practice of Garbha Sanskar. 
          Every module has four layers: Shastra (scripture), Vijnana (science), Taknik (technique), and Sadhana (your own practice). 
          You cannot skip layers. Work through each unit at your own pace — your progress is saved automatically.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 16, alignItems: "center" }}>
          <div style={{ flex: 1, background: "#F0EBE2", borderRadius: 4, height: 6 }}>
            <div style={{ background: "#C97B2A", borderRadius: 4, height: 6, width: `${pct}%`, transition: "width 0.5s" }} />
          </div>
          <span style={{ fontSize: 13, color: "#C97B2A", fontWeight: 500, whiteSpace: "nowrap" }}>{pct}% complete</span>
        </div>
      </div>

      <div className="stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 22 }}>
        {[
          { val: totalHours, label: "Hours of content" },
          { val: MODULES.length, label: "Modules" },
          { val: totalUnits, label: "Learning units" },
          { val: `${doneCount}/${totalUnits}`, label: "Units complete" },
        ].map(({ val, label }) => (
          <div key={label} style={{ background: "#FBF0E2", border: "1px solid #E8C98A", borderRadius: 10, padding: "14px 16px", textAlign: "center" }}>
            <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 26, fontWeight: 600, color: "#C97B2A" }}>{val}</div>
            <div style={{ fontSize: 11, color: "#7A6A5A", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, color: "#aaa", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Course Modules</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
        {MODULES.map(m => {
          const done = m.units.filter(u => completed.has(u.id)).length;
          const mpct = Math.round((done / m.units.length) * 100);
          return (
            <div key={m.id} onClick={() => onSelectModule(m.id)} style={{
              background: "#fff", border: "1px solid #E5DDD0", borderTop: `4px solid ${m.color}`,
              borderRadius: 10, padding: "14px 16px", cursor: "pointer",
              transition: "box-shadow 0.15s"
            }}
            onMouseOver={e => e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)"}
            onMouseOut={e => e.currentTarget.style.boxShadow = "none"}>
              <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 26, fontWeight: 600, color: m.color }}>{m.num}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#5F4B32", marginBottom: 4, lineHeight: 1.3 }}>{m.title}</div>
              <div style={{ fontSize: 11, color: "#aaa", marginBottom: 8 }}>{m.hours}h · {m.units.length} units</div>
              <div style={{ background: "#F0EBE2", borderRadius: 3, height: 3 }}>
                <div style={{ background: m.color, borderRadius: 3, height: 3, width: `${mpct}%`, transition: "width 0.4s" }} />
              </div>
              <div style={{ fontSize: 11, color: m.color, marginTop: 4, fontStyle: "italic", lineHeight: 1.3 }}>{m.theme}</div>
            </div>
          );
        })}
      </div>

      <div style={{
        background: "#FBF0E2", borderLeft: "4px solid #C97B2A", borderRadius: "0 8px 8px 0",
        padding: "14px 18px", marginTop: 22,
        fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 16, fontStyle: "italic", color: "#5F4B32"
      }}>
        "You cannot transmit what you do not embody. The tradition does not teach this as an ideal. It teaches it as a fact."
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [completed, setCompleted] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem("assar_gs_v2") || "[]")); }
    catch { return new Set(); }
  });

  const totalUnits = MODULES.reduce((s, m) => s + m.units.length, 0);
  const doneCount = completed.size;
  const overallPct = Math.round((doneCount / totalUnits) * 100);

  const markComplete = useCallback((uid) => {
    setCompleted(prev => {
      const next = new Set(prev);
      next.add(uid);
      try { localStorage.setItem("assar_gs_v2", JSON.stringify([...next])); } catch {}
      return next;
    });
  }, []);

  // Wraps setView so mobile sidebar auto-closes after a nav choice
  const navigate = useCallback((target) => {
    setView(target);
    setSidebarOpen(false);
  }, []);

  const currentModule = view.startsWith("M") ? MODULES.find(m => m.id === view) : null;

  return (
    <div className="app-grid" style={{ display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "100vh", fontFamily: "'Work Sans', system-ui, sans-serif", background: "#F8F3EB" }}>

      {/* Mobile backdrop — taps close the sidebar */}
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          style={{
            display: "none",
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)",
            zIndex: 99,
          }}
        />
      )}

      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`} style={{ background: "#fff", borderRight: "1px solid #E5DDD0", position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {/* Logo */}
        <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #E5DDD0" }}>
          <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 16, fontWeight: 600, color: "#5F4B32" }}>Garbha Sanskar</div>
          <div style={{ fontSize: 11, color: "#aaa", marginTop: 2 }}>Practitioner Certification · ASSAR Wellness</div>
        </div>

        {/* Progress */}
        <div style={{ padding: "10px 14px", background: "#FBF8F4", borderBottom: "1px solid #E5DDD0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#aaa", marginBottom: 5 }}>
            <span>Overall progress</span><span style={{ color: "#C97B2A", fontWeight: 500 }}>{overallPct}%</span>
          </div>
          <div style={{ background: "#E8C98A", borderRadius: 3, height: 3 }}>
            <div style={{ background: "#C97B2A", borderRadius: 3, height: 3, width: `${overallPct}%`, transition: "width 0.5s" }} />
          </div>
        </div>

        {/* Nav */}
        <div style={{ flex: 1, overflowY: "auto", padding: "6px 0" }}>
          {/* Home */}
          {[{ id: "home", label: "Course Home", sub: "Overview & all modules", icon: "⌂", color: "#C97B2A" }
          ].map(item => (
            <div key={item.id} onClick={() => navigate(item.id)} style={{
              display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 14px",
              cursor: "pointer", borderLeft: `3px solid ${view === item.id ? "#C97B2A" : "transparent"}`,
              background: view === item.id ? "#FBF0E2" : "transparent",
              transition: "all 0.12s"
            }}>
              <span style={{ fontSize: 16, marginTop: 1 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 500, color: view === item.id ? "#854F0B" : "#5F4B32" }}>{item.label}</div>
                <div style={{ fontSize: 11, color: "#aaa", marginTop: 1 }}>{item.sub}</div>
              </div>
            </div>
          ))}

          <div style={{ fontSize: 10, color: "#ccc", fontWeight: 600, letterSpacing: "0.1em", padding: "10px 14px 4px", textTransform: "uppercase" }}>Modules</div>

          {MODULES.map(m => {
            const done = m.units.filter(u => completed.has(u.id)).length;
            const mpct = Math.round((done / m.units.length) * 100);
            const active = view === m.id;
            return (
              <div key={m.id} onClick={() => navigate(m.id)} style={{
                display: "flex", alignItems: "flex-start", gap: 9, padding: "9px 14px",
                cursor: "pointer", borderLeft: `3px solid ${active ? m.color : "transparent"}`,
                background: active ? m.bg : "transparent", transition: "all 0.12s"
              }}>
                <span style={{
                  fontSize: 12, fontWeight: 600, padding: "2px 7px", borderRadius: 5,
                  background: `${m.color}22`, color: m.color, minWidth: 28, textAlign: "center", marginTop: 1
                }}>{m.num}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: active ? m.color : "#5F4B32", lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.title}</div>
                  <div style={{ fontSize: 10, color: "#bbb", marginTop: 2 }}>{m.hours}h · {done}/{m.units.length}</div>
                  {mpct > 0 && (
                    <div style={{ background: "#E8C98A", borderRadius: 2, height: 2, marginTop: 4 }}>
                      <div style={{ background: m.color, borderRadius: 2, height: 2, width: `${mpct}%` }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ padding: "10px 14px", borderTop: "1px solid #E5DDD0", fontSize: 10, color: "#ccc" }}>
          {totalUnits} units · 48h · Self-paced · Living LMS
        </div>
      </div>

      {/* MAIN */}
      <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Topbar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #E5DDD0", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flex: 1 }}>
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              style={{
                display: "none",
                background: "transparent", border: "1px solid #E5DDD0",
                borderRadius: 8, padding: "6px 10px", cursor: "pointer",
                fontSize: 16, color: "#5F4B32", fontFamily: "inherit",
                lineHeight: 1,
              }}
            >☰</button>
            <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 17, color: "#5F4B32", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {view === "home" ? "Course Home" : currentModule?.title || ""}
            </div>
          </div>
          <span className="topbar-badge" style={{ fontSize: 11, color: "#C97B2A", background: "#FBF0E2", border: "1px solid #E8C98A", padding: "3px 12px", borderRadius: 20, letterSpacing: "0.06em", whiteSpace: "nowrap", flexShrink: 0 }}>
            ASSAR WELLNESS · AHMEDABAD
          </span>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {view === "home" && <HomePanel completed={completed} onSelectModule={navigate} />}
          {view.startsWith("M") && currentModule && (
            <ModulePanel mod={currentModule} completed={completed} onComplete={markComplete} />
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Work+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #E5DDD0; border-radius: 3px; }

        /* ─── MOBILE (≤768px) ─── */
        @media (max-width: 768px) {
          .app-grid { grid-template-columns: 1fr !important; }

          /* Sidebar becomes slide-in overlay */
          .sidebar {
            position: fixed !important;
            top: 0; left: 0;
            width: 280px !important;
            height: 100vh !important;
            transform: translateX(-100%);
            transition: transform 0.25s ease;
            z-index: 100;
            box-shadow: 2px 0 24px rgba(0,0,0,0.18);
          }
          .sidebar.sidebar-open { transform: translateX(0); }
          .sidebar-backdrop { display: block !important; }

          /* Hamburger button visible on mobile */
          .menu-toggle { display: flex !important; align-items: center; justify-content: center; }

          /* Hide the "ASSAR WELLNESS · AHMEDABAD" badge on small screens to save room */
          .topbar-badge { display: none; }

          /* Stat grid stacks 2×2 */
          .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }

          /* Tighter paddings on phones */
          .module-panel { padding: 16px 16px !important; }
          .home-panel { padding: 18px 16px !important; }
        }

        /* Even smaller phones (≤380px) */
        @media (max-width: 380px) {
          .sidebar { width: 88vw !important; }
          .stat-grid { gap: 8px !important; }
        }
      `}</style>
    </div>
  );
}
