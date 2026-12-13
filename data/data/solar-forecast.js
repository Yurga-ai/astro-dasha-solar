window.ASTRO_DATA = window.ASTRO_DATA || {};

window.ASTRO_DATA.solarForecast = {
    en: {
        scrolls: [
            {
                title: "Ascendant at 15°21′ Scorpio",
                text: "Sets the tone for the entire solar year (September 2026 — September 2027): a period of inner composure, depth, rebuilding personal boundaries, and letting go of superficial decisions. Scorpio rising typically tunes you into serious inner work and the ability to act strategically without revealing all your plans ahead of time.",
                buttons: [
                    { key: "ascStrengths", label: "Strengths" },
                    { key: "ascRisks", label: "Risks" }
                ]
            },
            {
                title: "MC at 4°21′ Virgo",
                text: "The MC in Virgo shifts external goals into a practical plane: order, professionalism, attention to detail, building reliable work systems, and achieving tangible, measurable results.",
                buttons: [
                    { key: "mcStrengths", label: "Strengths" },
                    { key: "mcRisks", label: "Risks" }
                ]
            },
            {
                title: "Solar Return Sun",
                text: "The Sun stands at 20°42′ Virgo in the 10th house — one of the strongest placements for social realization. The main focus of the year will likely revolve around career, status, personal reputation, major life goals, and responsibility. Events often encourage you to take a steadier position, demonstrate competence, and bring key projects to a visible finish.",
                buttons: [
                    { key: "sunStrengths", label: "Strengths" },
                    { key: "sunRisks", label: "Risks" }
                ]
            },
            {
                title: "Solar Return Moon",
                text: "The Moon is placed at 19°35′ Libra in the 11th house. The emotional backdrop of the year is closely tied to your social circle, like-minded people, friends, group projects, and future plans. Inner balance depends largely on the quality of dialogue with others, a sense of fairness, and support from those who share your views.",
                buttons: [
                    { key: "moonStrengths", label: "Strengths" },
                    { key: "moonRisks", label: "Risks" }
                ]
            },
            {
                title: "Ruler of the Solar Ascendant",
                text: "Scorpio has two rulers, and both add essential brushstrokes to the year:\n\nPluto (modern ruler) at 3°19′ Aquarius (retrograde) in the 3rd house points to a deep transformation in thinking, communication, learning, information work, and documents. Old ways of communicating may be revised in favor of more honest and independent ones.\n\nMars (traditional ruler) at 21°11′ Cancer in the 8th house (near the 9th house cusp) directs energy toward shared resources, finances, emotional security, and solving non-standard or crisis tasks. Proximity to the 9th house adds motivation to broaden horizons, travel, or rethink past beliefs.",
                buttons: [
                    { key: "rulerStrengths", label: "Strengths" },
                    { key: "rulerRisks", label: "Risks" }
                ]
            },
            {
                title: "Stelliums",
                text: "Planetary distribution: there is no classic tight stellium (three or more planets in close conjunction in one sign), but the upper hemisphere is strongly emphasized (houses 9–11 with Jupiter, the Sun, Mercury, and the Moon). This makes the year socially active and oriented toward external goals and engagement with the world."
            },
            {
                title: "Angular & Near-Angular Points",
                text: "The Lunar Nodes axis runs close to the vertical axis of the chart: the South Node (29°43′ Leo) sits near the MC, while the North Node (29°43′ Aquarius) sits near the IC (4°21′ Pisces). This placement often raises the question of balancing familiar public roles with the need to strengthen your home base and inner foundation.\n\nUranus at 5°42′ Gemini (retrograde) in the 7th house brings a need for freedom, fresh perspectives, and readiness for unexpected turns in agreements within both personal and business partnerships."
            },
            {
                title: "Aspects Within the Solar Return",
                text: "Key planetary configurations shaping the dynamics of the year.",
                italic: true,
                buttons: [
                    { key: "aspectGrandTrine", label: "Grand Air Trine" },
                    { key: "aspectSunMars", label: "Sun Sextile Mars" },
                    { key: "aspectMoonTense", label: "Challenging Moon Aspects" },
                    { key: "aspectVenusSquare", label: "Venus Square Pluto" }
                ]
            },
            {
                title: "Solar Planets in Natal Houses",
                text: "Show which core areas of life from your natal chart receive the main events and themes of the year.",
                italic: true,
                buttons: [
                    { key: "spAsc", label: "Solar Ascendant" },
                    { key: "spSun", label: "Solar Sun" },
                    { key: "spMoon", label: "Solar Moon" },
                    { key: "spJupiter", label: "Solar Jupiter" },
                    { key: "spSaturnNeptune", label: "Solar Retrograde Saturn & Neptune" },
                    { key: "spPluto", label: "Solar Pluto" },
                    { key: "spUranus", label: "Solar Uranus" }
                ]
            },
            {
                title: "Natal Planets in Solar Houses",
                text: "Reveal which innate qualities and habits are «activated» in specific areas of the current cycle.",
                italic: true,
                buttons: [
                    { key: "npSaturnUranus", label: "Natal Saturn & Uranus" },
                    { key: "npVirgoGroup", label: "Natal Moon, Mars, Mercury & Sun" },
                    { key: "npVenus", label: "Natal Venus" },
                    { key: "npPluto", label: "Natal Pluto" },
                    { key: "npJupiter", label: "Natal Jupiter" }
                ]
            },
            {
                title: "Solar-to-Natal Conjunctions & Aspects",
                text: "Act as the main triggers of the year, showing where the cycle's events resonate most strongly with your long-term path.",
                italic: true,
                buttons: [
                    { key: "snAcMc", label: "AC / MC Conjunction" },
                    { key: "snMcMoon", label: "MC / Moon Conjunction" },
                    { key: "snJupVen", label: "Jupiter / Venus Conjunction" },
                    { key: "snVenPlu", label: "Venus / Pluto Conjunction" },
                    { key: "snSatAc", label: "Saturn / AC Square" },
                    { key: "snMarsSun", label: "Mars / Sun Sextile" }
                ]
            }
        ],
        details: {
            ascStrengths: {
                title: "Strengths",
                items: [
                    { lead: "High focus and endurance:", body: "you gain the stamina to see complex, long-term tasks through to completion without turning back at the first obstacle." },
                    { lead: "Strategic thinking and insight:", body: "it becomes easier to see the essence of processes, read hidden motives, and spot pitfalls in time." },
                    { lead: "Ability to set boundaries:", body: "saying «no», cutting off unnecessary obligations, and protecting your own interests comes more naturally." },
                    { lead: "Capacity for deep renewal:", body: "the year is well suited for consciously letting go of what has long outlived its usefulness (in habits, projects, or relationships) and stepping into a new level of independence." },
                    { lead: "Inner composure:", body: "calm confidence and restraint earn respect and draw attention without unnecessary fuss." }
                ]
            },
            ascRisks: {
                title: "Risks",
                items: [
                    { lead: "Tendency toward hyper-control:", body: "the urge to calculate everything and keep it under tight control can create excess inner tension and make it harder to trust circumstances." },
                    { lead: "Guardedness and wariness:", body: "the habit of keeping plans under wraps can sometimes turn into distrust, making it harder to ask for help or share feelings openly." },
                    { lead: "Buildup of emotional tension:", body: "Scorpio experiences events deeply, so unspoken emotions and trying to «digest everything alone» can lead to fatigue or sharp reactions." },
                    { lead: "All-or-nothing thinking:", body: "there is a risk of seeing situations in extremes and cutting ties abruptly where a calm adjustment would be enough." }
                ]
            },
            mcStrengths: {
                title: "Strengths",
                items: [
                    { lead: "Systematic approach and measurable results:", body: "the ability to break big goals into concrete, clear steps and organize workflows so they deliver tangible outcomes." },
                    { lead: "Strengthening reputation and mastery:", body: "a favorable period for professional growth, mastering applied skills, bringing order to projects, and establishing yourself as a reliable expert." },
                    { lead: "Attention to detail:", body: "spotting important nuances and potential mistakes earlier than others helps you make accurate decisions and save resources." },
                    { lead: "Healthy pragmatism:", body: "relying on facts, logic, and real value instead of empty promises or fuss." },
                    { lead: "Calm discipline:", body: "willingness to see things through methodically and without unnecessary noise." }
                ]
            },
            mcRisks: {
                title: "Risks",
                items: [
                    { lead: "Perfectionism and getting stuck in details:", body: "trying to polish every detail to perfection can delay deadlines, postpone important launches, or obscure the bigger picture." },
                    { lead: "Heightened self-criticism:", body: "a tendency to downplay what you have already achieved and fixate on flaws, draining satisfaction from your work." },
                    { lead: "Burnout from routine and micromanagement:", body: "trying to control every process personally and taking on too many operational tasks can quickly deplete your energy." },
                    { lead: "Excessive caution:", body: "relying only on what is proven and familiar can sometimes hold you back from bigger ambitions, bold moves, and stepping up to a new level." }
                ]
            },
            sunStrengths: {
                title: "Strengths",
                items: [
                    { lead: "High visibility and recognition:", body: "the year offers a chance to step into the spotlight, strengthen authority, and receive well-earned recognition for your work, competence, and responsibility." },
                    { lead: "Clear direction and focus:", body: "it becomes easier to define your main goal for the year, separate priorities from distractions, and channel energy into concrete results." },
                    { lead: "Growth in status and independence:", body: "a strong time for a career step, launching a meaningful personal project, moving into a weightier role, or formalizing a new life stage." },
                    { lead: "Practical efficiency:", body: "Virgo helps you not only set ambitious goals, but also calmly and methodically bring them to high-quality execution." },
                    { lead: "Grounding in real achievements:", body: "self-confidence during this period is backed by tangible facts and completed work rather than external noise." }
                ]
            },
            sunRisks: {
                title: "Risks",
                items: [
                    { lead: "Over-focus on work and lack of rest:", body: "heavy emphasis on status and duties can crowd out personal life, recovery, and simple joys, leading to accumulated fatigue." },
                    { lead: "Dependence on external approval:", body: "striving to meet a high bar can sometimes amplify anxiety about others' opinions or fear of making a public mistake." },
                    { lead: "Excessive load of responsibility:", body: "there is a risk of taking on too many of other people's tasks and obligations under the belief that «no one will do it better»." },
                    { lead: "Rigidity toward yourself and the process:", body: "when the goal outweighs everything else, it becomes harder to stay flexible and adjust the plan in time if circumstances shift." }
                ]
            },
            moonStrengths: {
                title: "Strengths",
                items: [
                    { lead: "Support from your circle and like-minded people:", body: "emotional comfort and inspiration often come through friends, interest-based communities, and people looking in the same direction." },
                    { lead: "Diplomacy and negotiation skills:", body: "Libra helps smooth sharp edges, find compromises, and build harmonious dialogue in team and partner projects." },
                    { lead: "Refreshing your social circle:", body: "a favorable time for useful introductions, expanding social ties, and joining new communities that open fresh prospects." },
                    { lead: "Ability to see the bigger picture:", body: "the 11th house helps you step back from minor daily friction and focus on long-term plans and your vision of the future." },
                    { lead: "Aesthetics and a pull toward balance:", body: "an inner need for beauty, fairness, and a calm atmosphere helps you structure your daily rhythm more gently." }
                ]
            },
            moonRisks: {
                title: "Risks",
                items: [
                    { lead: "Mood dependence on others:", body: "your emotional state may fluctuate too strongly based on other people's reactions, group atmosphere, or misunderstandings with friends." },
                    { lead: "Hesitation and difficulty choosing:", body: "trying to consider everyone's interests and avoid offending anyone can delay personal decisions." },
                    { lead: "Suppressing uncomfortable emotions:", body: "wanting to keep surface politeness and «peace at any cost» can cause real dissatisfaction to build up inside instead of being voiced in time." },
                    { lead: "Scattering energy on others' agendas:", body: "a risk of getting too involved in collective tasks and others' expectations at the expense of your own boundaries and rest." }
                ]
            },
            rulerStrengths: {
                title: "Strengths",
                items: [
                    { lead: "High intuitive accuracy in complex situations:", body: "Mars in Cancer and the 8th house helps you sense hidden dynamics, spot risks early, and protect what truly matters — family, assets, and personal security." },
                    { lead: "Ability to mobilize in a crisis:", body: "in unusual or tense circumstances, inner endurance, composure, and readiness to act decisively without fuss come forward." },
                    { lead: "Practical handling of shared resources:", body: "a strong placement for organizing joint finances, investments, insurance, loans, or long-term commitments." },
                    { lead: "Impulse to expand horizons:", body: "proximity to the 9th house cusp adds energy for learning, revising outdated beliefs, travel, and stepping beyond your usual scale of tasks." }
                ]
            },
            rulerRisks: {
                title: "Risks",
                items: [
                    { lead: "Emotional impulsiveness in arguments:", body: "in Cancer, Mars tends to take criticism or pressure too personally, which can trigger hurt feelings, passive aggression, or sharp defensive reactions." },
                    { lead: "Tension around money and control:", body: "the 8th house can sharpen issues around dividing shared resources, debts, or partnership boundaries if agreements are not discussed in advance." },
                    { lead: "Tendency toward inner overheating:", body: "acting out of anxiety or trying to safeguard everything at once can quickly exhaust the nervous system." },
                    { lead: "Sharpness when defending views:", body: "9th-house influence can sometimes spark arguments «on principle», where the urge to prove your point makes it harder to calmly hear the other side." }
                ]
            },
            aspectGrandTrine: {
                title: "Grand Air Trine & «Kite»",
                items: [
                    {
                        note: "Mercury (4°39′ Libra), Uranus (5°42′ Gemini), and Pluto (3°19′ Aquarius) form a powerful trine that closes into a «Kite» with Neptune (3°21′ Aries) in the 4th house (via Mercury's opposition to Neptune and Neptune's sextiles to Uranus and Pluto)."
                    },
                    {
                        body: "This is a strong intellectual resource of the year: it helps you find unconventional solutions, negotiate flexibly, and adapt quickly. The point of attention here is Mercury opposite Neptune, which calls for verifying facts and not relying on assumptions in important matters."
                    }
                ]
            },
            aspectSunMars: {
                title: "Sun Sextile Mars",
                items: [
                    {
                        body: "An exact aspect between the 10th and 8th houses provides practical endurance, focus, and the ability to calmly turn work plans into concrete action."
                    }
                ]
            },
            aspectMoonTense: {
                title: "Challenging Moon Aspects",
                items: [
                    {
                        body: "The Moon's square to Mars and opposition to retrograde Saturn (12°53′ Aries) mark the main zone of emotional tension. Moments of fatigue, inner conflict between «want» and «must», or a sense of heavy load are possible. At the same time, the Moon's sextile to Jupiter (16°16′ Leo in the 9th house) acts as a gentle safety net, helping restore optimism through learning, new experiences, and a broader perspective."
                    }
                ]
            },
            aspectVenusSquare: {
                title: "Venus Square Pluto",
                items: [
                    {
                        body: "Venus (1°58′ Scorpio, 12th house) square Pluto deepens personal feelings and hidden processes around love and finances — honesty with yourself and careful stewardship of your own resources are especially important here."
                    }
                ]
            },
            spAsc: {
                title: "Solar Ascendant",
                items: [
                    { body: "Solar Ascendant (15°21′ Scorpio) on the cusp of the 10th natal house (near natal MC at 17°58′ Scorpio): the main vector of the year points straight to status, career, reputation, and major life goals. Personal initiative in this cycle directly strengthens your position." }
                ]
            },
            spSun: {
                title: "Solar Sun & Mercury",
                items: [
                    { body: "Solar Sun (20°42′ Virgo) and Mercury (4°39′ Libra) in the 8th natal house: the year's energy touches deep inner restructuring, shared finances, taxes, investments, psychology, and the ability to act confidently in complex, non-standard situations." }
                ]
            },
            spMoon: {
                title: "Solar Moon & Venus",
                items: [
                    { body: "Solar Moon (19°35′ Libra) on the cusp of the 9th natal house (20°17′ Libra) and Venus (1°58′ Scorpio) in the 9th natal house: emotional resonance and the search for beauty this year are linked to expanding horizons — travel, study, a change of scenery, international contacts, or rethinking past beliefs." }
                ]
            },
            spJupiter: {
                title: "Solar Jupiter & Mars",
                items: [
                    { body: "Solar Jupiter (16°16′ Leo) and Mars (21°11′ Cancer) in the 7th natal house: the year noticeably activates partnerships (personal and business), open agreements, and collaboration with others — bringing both high energy and new opportunities." }
                ]
            },
            spSaturnNeptune: {
                title: "Solar Retrograde Saturn & Neptune",
                items: [
                    { body: "Solar retrograde Saturn (12°53′ Aries) and Neptune (3°21′ Aries) in the 2nd natal house (approaching the 3rd): personal income, self-worth, and material stability call for structure, sober calculation, and bringing order to everyday resources." }
                ]
            },
            spPluto: {
                title: "Solar Pluto",
                items: [
                    { body: "Solar Pluto (3°19′ Aquarius) in the 1st natal house: initiates a deep, gradual renewal of your personal image, how you present yourself, and your inner foundation." }
                ]
            },
            spUranus: {
                title: "Solar Uranus",
                items: [
                    { body: "Solar Uranus (5°42′ Gemini) in the 4th natal house (near the 5th house cusp): brings changes or a fresh perspective to home life, family atmosphere, and matters related to children and personal creativity." }
                ]
            },
            npSaturnUranus: {
                title: "Natal Saturn & Uranus",
                items: [
                    { body: "Natal Saturn (23°24′ Scorpio) and Uranus (14°10′ Sagittarius) in the 1st solar house: the ruler of the natal Ascendant (Saturn) lands directly in the 1st house of the year — activating mature composure, self-discipline, and self-reliance. Uranus on the 2nd house border adds readiness to solve financial matters in unconventional ways." }
                ]
            },
            npVirgoGroup: {
                title: "Natal Moon, Mars, Mercury & Sun",
                items: [
                    { body: "Natal Moon (3°56′ Virgo), Mars (2°13′ Virgo), Mercury (12°26′ Virgo), and Sun (20°42′ Virgo) in the 10th solar house: nearly the entire natal Virgo stellium rises to the top of the year's chart. Natural analytical skill, practicality, attention to detail, and diligence become your main tools for external results." }
                ]
            },
            npVenus: {
                title: "Natal Venus",
                items: [
                    { body: "Natal Venus (19°38′ Leo) in the 9th solar house: natural taste, dignity, and a desire for brightness come alive through travel, learning, cultural experiences, and broadening your outlook." }
                ]
            },
            npPluto: {
                title: "Natal Pluto",
                items: [
                    { body: "Natal Pluto (3°00′ Scorpio) in the 12th solar house: innate inner depth and endurance work «behind the scenes» — helping you quietly process complex emotions and release what is outdated without external drama." }
                ]
            },
            npJupiter: {
                title: "Natal Jupiter",
                items: [
                    { body: "Natal Jupiter (7°45′ Aquarius) in the 3rd solar house: natural broad-mindedness and friendliness express themselves through communication, learning, new contacts, and everyday logistics." }
                ]
            },
            snAcMc: {
                title: "AC / MC Conjunction",
                items: [
                    { body: "Solar Ascendant (15°21′ Scorpio) conjunct natal MC (17°58′ Scorpio): one of the strongest indicators of the year — personal mindset and external ambitions align, offering a chance to make a noticeable step forward in status or a major life project." }
                ]
            },
            snMcMoon: {
                title: "MC / Moon Conjunction",
                items: [
                    { body: "Solar MC (4°21′ Virgo) in exact conjunction with natal Moon (3°56′ Virgo) and close to natal Mars (2°13′ Virgo): this year's goals are not merely formal — they will be experienced very personally and emotionally, calling for lively, active involvement." }
                ]
            },
            snJupVen: {
                title: "Jupiter / Venus Conjunction",
                items: [
                    { body: "Solar Jupiter (16°16′ Leo) conjunct natal Venus (19°38′ Leo): a warm and generous aspect of the year. Typically brings fortunate turns in partnerships, pleasant introductions, heightened charm, inspiration, or financial bonuses." }
                ]
            },
            snVenPlu: {
                title: "Venus / Pluto Conjunction",
                items: [
                    { body: "Solar Venus (1°58′ Scorpio) in exact conjunction with natal Pluto (3°00′ Scorpio): a deep trigger in the realm of feelings and values. The year can bring strong emotional renewal, a reassessment of attachments, and a more honest view of personal and financial boundaries." }
                ]
            },
            snSatAc: {
                title: "Saturn / AC Square",
                items: [
                    { body: "Solar Saturn (12°53′ Aries) in exact square to natal Ascendant (13°51′ Capricorn): a durability test. Since Saturn rules Dariia's natal chart, this square encourages mature decisions, dropping excess load, and setting clearer personal rules." }
                ]
            },
            snMarsSun: {
                title: "Mars / Sun Sextile",
                items: [
                    { body: "Solar Mars (21°11′ Cancer) in exact sextile to natal Sun (20°42′ Virgo): practical support — providing enough energy and stamina to calmly turn the year's plans into real action." }
                ]
            }
        }
    },
    ru: {
        scrolls: [
            {
                title: "Асцендент в 15°21′ Скорпиона",
                text: "Задаёт тон всего солярного года (сентябрь 2026 — сентябрь 2027): это период внутренней собранности, глубины, пересборки личных границ и отказа от поверхностных решений. Скорпион на восходе обычно настраивает на серьёзную внутреннюю работу и умение действовать стратегически, не раскрывая раньше времени все свои планы.",
                buttons: [
                    { key: "ascStrengths", label: "Сильные стороны" },
                    { key: "ascRisks", label: "Риски" }
                ]
            },
            {
                title: "MC в 4°21′ Девы",
                text: "Положение MC в Деве переводит фокус внешних целей в практическую плоскость: порядок, профессионализм, внимание к деталям, выстраивание рабочих систем и получение осязаемых, измеримых результатов.",
                buttons: [
                    { key: "mcStrengths", label: "Сильные стороны" },
                    { key: "mcRisks", label: "Риски" }
                ]
            },
            {
                title: "Положение солярного Солнца",
                text: "Солнце стоит в 20°42′ Девы в 10-м доме — это одно из самых сильных положений для социальной реализации. Главный фокус года, скорее всего, будет связан с карьерой, статусом, личной репутацией, важными жизненными целями и ответственностью. В такой год события часто подталкивают к тому, чтобы занять более устойчивую позицию, проявить компетентность и довести ключевые проекты до видимого итога.",
                buttons: [
                    { key: "sunStrengths", label: "Сильные стороны" },
                    { key: "sunRisks", label: "Риски" }
                ]
            },
            {
                title: "Луна в соляре",
                text: "Луна расположена в 19°35′ Весов в 11-м доме. Эмоциональный фон года тесно связан с кругом общения, единомышленниками, друзьями, коллективными проектами и планами на будущее. Внутреннее равновесие в этот период во многом зависит от качества диалога с окружающими, ощущения справедливости и поддержки со стороны тех, кто разделяет ваши взгляды.",
                buttons: [
                    { key: "moonStrengths", label: "Сильные стороны" },
                    { key: "moonRisks", label: "Риски" }
                ]
            },
            {
                title: "Управитель солярного Асцендента",
                text: "У Скорпиона два управителя, и оба дают важные штрихи к картине года:\n\nПлутон (высший управитель) в 3°19′ Водолея (ретроградный) в 3-м доме указывает на глубокую трансформацию в сфере мышления, общения, обучения, работы с информацией и документами. Старые способы коммуникации могут пересматриваться в пользу более честных и независимых.\n\nМарс (классический управитель) в 21°11′ Рака в 8-м доме (вблизи куспида 9-го дома) направляет активность на работу с общими ресурсами, финансами, эмоциональной безопасностью и решением нестандартных или кризисных задач. Близость к 9-му дому добавляет мотивацию к расширению горизонтов, поездкам или пересмотру прежних убеждений.",
                buttons: [
                    { key: "rulerStrengths", label: "Сильные стороны" },
                    { key: "rulerRisks", label: "Риски" }
                ]
            },
            {
                title: "Стеллиумы",
                text: "Распределение планет: классического плотного стеллиума (трёх и более планет в тесном соединении в одном знаке) в карте нет, однако заметно выделена верхняя полусфера (9–11-й дома с Юпитером, Солнцем, Меркурием и Луной). Это делает год социально активным и ориентированным на внешние задачи и взаимодействие с миром."
            },
            {
                title: "Угловые и приугловые точки",
                text: "Ось Лунных Узлов проходит вблизи вертикальной оси карты: Южный Узел (29°43′ Льва) стоит рядом с MC, а Северный Узел (29°43′ Водолея) — рядом с IC (4°21′ Рыб). Такая позиция часто поднимает вопрос баланса между привычными внешними ролями и потребностью укрепить тыл, дом и внутреннюю опору.\n\nУран в 5°42′ Близнецов (ретроградный) в 7-м доме привносит в сферу партнёрства (как личного, так и делового) потребность в свободе, свежем взгляде и готовности к неожиданным поворотам в договорённостях."
            },
            {
                title: "Аспекты внутри соляра",
                text: "Ключевые конфигурации планет, задающие динамику солярного года.",
                italic: true,
                buttons: [
                    { key: "aspectGrandTrine", label: "Большой Воздушный Тригон" },
                    { key: "aspectSunMars", label: "Секстиль Солнца и Марса" },
                    { key: "aspectMoonTense", label: "Напряжённые аспекты Луны" },
                    { key: "aspectVenusSquare", label: "Квадрат Венеры" }
                ]
            },
            {
                title: "Солярные планеты в натальных домах",
                text: "Показывают, в какие базовые сферы жизни из натальной карты приходят главные события и темы года.",
                italic: true,
                buttons: [
                    { key: "spAsc", label: "Солярный Асцендент" },
                    { key: "spSun", label: "Солярное Солнце" },
                    { key: "spMoon", label: "Солярная Луна" },
                    { key: "spJupiter", label: "Солярный Юпитер" },
                    { key: "spSaturnNeptune", label: "Солярные ретроградные Сатурн и Нептун" },
                    { key: "spPluto", label: "Солярный Плутон" },
                    { key: "spUranus", label: "Солярный Уран" }
                ]
            },
            {
                title: "Натальные планеты в солярных домах",
                text: "Подсказывают, какие врождённые качества и привычки «включаются» в конкретных сферах текущего цикла.",
                italic: true,
                buttons: [
                    { key: "npSaturnUranus", label: "Натальный Сатурн и Уран" },
                    { key: "npVirgoGroup", label: "Натальные Луна, Марс, Меркурий и Солнце" },
                    { key: "npVenus", label: "Натальная Венера" },
                    { key: "npPluto", label: "Натальный Плутон" },
                    { key: "npJupiter", label: "Натальный Юпитер" }
                ]
            },
            {
                title: "Соединения и аспекты солярных планет к натальным",
                text: "Работают как главные триггеры года, показывая, где события цикла сильнее всего перекликаются с долгосрочным путём.",
                italic: true,
                buttons: [
                    { key: "snAcMc", label: "Соединение AC/MC" },
                    { key: "snMcMoon", label: "Соединение MC/Луна" },
                    { key: "snJupVen", label: "Соединение Юпитер/Венера" },
                    { key: "snVenPlu", label: "Соединение Венера/Плутон" },
                    { key: "snSatAc", label: "Квадрат Сатурн/AC" },
                    { key: "snMarsSun", label: "Секстиль Марс/Солнце" }
                ]
            }
        ],
        details: {
            ascStrengths: {
                title: "Сильные стороны",
                items: [
                    { lead: "Высокая концентрация и выносливость:", body: "появляется ресурс доводить до конца сложные, долгие задачи и не сворачивать с пути при первых трудностях." },
                    { lead: "Стратегическое мышление и проницательность:", body: "проще видеть суть процессов, считывать скрытые мотивы людей и вовремя замечать подводные камни." },
                    { lead: "Умение выстраивать границы:", body: "становится легче говорить «нет», отсекать лишние обязательства и защищать свои интересы." },
                    { lead: "Способность к глубокому обновлению:", body: "год хорошо подходит для осознанного отказа от того, что давно изжило себя (в привычках, проектах или формате общения), и выхода на новый уровень самостоятельности." },
                    { lead: "Внутренняя собранность:", body: "спокойная уверенность и сдержанность вызывают уважение и притягивают внимание без лишней суеты." }
                ]
            },
            ascRisks: {
                title: "Риски",
                items: [
                    { lead: "Склонность к гиперконтролю:", body: "желание всё просчитать и держать под контролем может создавать лишнее внутреннее напряжение и мешать доверять обстоятельствам." },
                    { lead: "Закрытость и настороженность:", body: "привычка не раскрывать планы раньше времени иногда переходит в недоверчивость, из-за чего сложнее просить о помощи или открыто делиться переживаниями." },
                    { lead: "Накопление эмоционального напряжения:", body: "Скорпион проживает события глубоко, поэтому невысказанные эмоции и попытка «переварить всё в себе» способны приводить к усталости или резким реакциям." },
                    { lead: "Категоричность:", body: "риск воспринимать ситуации по принципу «всё или ничего» и рубить с плеча там, где достаточно спокойной корректировки." }
                ]
            },
            mcStrengths: {
                title: "Сильные стороны",
                items: [
                    { lead: "Системность и измеримый результат:", body: "умение раскладывать большие цели на конкретные, понятные шаги и выстраивать рабочие процессы так, чтобы они давали осязаемый итог." },
                    { lead: "Укрепление репутации и мастерства:", body: "удачный период для роста в профессии, освоения прикладных навыков, наведения порядка в проектах и утверждения статуса надёжного эксперта." },
                    { lead: "Внимательность к деталям:", body: "способность замечать важные нюансы и потенциальные ошибки раньше других, что помогает принимать точные решения и беречь ресурсы." },
                    { lead: "Здоровый прагматизм:", body: "опора на факты, логику и реальную пользу вместо пустых обещаний или суеты." },
                    { lead: "Спокойная дисциплина:", body: "готовность методично и без лишнего шума доводить начатое до конца." }
                ]
            },
            mcRisks: {
                title: "Риски",
                items: [
                    { lead: "Перфекционизм и застревание в мелочах:", body: "стремление довести каждую деталь до идеала может затягивать сроки, откладывать старт важных дел или мешать увидеть общую картину." },
                    { lead: "Повышенная самокритика:", body: "склонность обесценивать уже достигнутое и фокусироваться на недочётах, из-за чего пропадает ощущение удовлетворения от работы." },
                    { lead: "Выгорание от рутины и микроменеджмента:", body: "попытка проконтролировать каждый процесс лично и взять на себя слишком много операционных задач способна быстро истощить силы." },
                    { lead: "Излишняя осторожность:", body: "привычка опираться только на проверенное и понятное иногда удерживает от более масштабных амбиций, смелых шагов и заметного выхода на новый уровень." }
                ]
            },
            sunStrengths: {
                title: "Сильные стороны",
                items: [
                    { lead: "Высокая видимость и признание:", body: "год даёт шанс выйти на первый план, укрепить авторитет и получить заслуженную оценку своей работы, компетентности и ответственности." },
                    { lead: "Чёткий вектор и собранность:", body: "проще сформулировать главную цель года, отделить приоритетное от второстепенного и направить энергию в конкретный результат." },
                    { lead: "Рост статуса и самостоятельности:", body: "удачное время для карьерного шага, запуска значимого личного проекта, смены роли на более весомую или оформления нового жизненного этапа." },
                    { lead: "Практическая эффективность:", body: "знак Девы помогает не просто ставить амбициозные задачи, но и спокойно, методично доводить их до качественного исполнения." },
                    { lead: "Опора на реальные достижения:", body: "уверенность в себе в этот период подкрепляется осязаемыми фактами и завершёнными делами, а не внешним шумом." }
                ]
            },
            sunRisks: {
                title: "Риски",
                items: [
                    { lead: "Перекос в работу и дефицит отдыха:", body: "сильный фокус на статусе и обязанностях может вытеснять личную жизнь, восстановление и простые радости, приводя к накопленной усталости." },
                    { lead: "Зависимость от внешней оценки:", body: "стремление соответствовать высокой планке иногда усиливает тревогу из-за чужого мнения или страх допустить публичную ошибку." },
                    { lead: "Чрезмерная нагрузка ответственностью:", body: "есть риск взвалить на себя слишком много чужих задач и обязательств, считая, что «никто не сделает лучше»." },
                    { lead: "Жёсткость к себе и к процессу:", body: "когда цель становится важнее всего остального, сложнее сохранять гибкость и вовремя корректировать план, если обстоятельства меняются." }
                ]
            },
            moonStrengths: {
                title: "Сильные стороны",
                items: [
                    { lead: "Поддержка окружения и единомышленников:", body: "эмоциональный комфорт и вдохновение в этот период часто приходят через друзей, союзы по интересам и людей, с которыми вы смотрите в одну сторону." },
                    { lead: "Дипломатичность и умение договариваться:", body: "знак Весов помогает сглаживать острые углы, находить компромиссы и выстраивать гармоничный диалог в коллективных и партнёрских проектах." },
                    { lead: "Обновление круга общения:", body: "удачное время для полезных знакомств, расширения социальных связей и входа в новые сообщества, которые открывают свежие перспективы." },
                    { lead: "Способность смотреть шире:", body: "11-й дом помогает отстраняться от сиюминутных бытовых мелочей и фокусироваться на долгосрочных планах и образе будущего." },
                    { lead: "Эстетика и стремление к балансу:", body: "внутренняя потребность в красоте, справедливости и спокойной атмосфере вокруг помогает бережнее выстраивать свой повседневный ритм." }
                ]
            },
            moonRisks: {
                title: "Риски",
                items: [
                    { lead: "Зависимость настроения от других людей:", body: "эмоциональное состояние может слишком сильно колебаться из-за чужих реакций, атмосферы в коллективе или ощущения недопонимания с друзьями." },
                    { lead: "Колебания и сложности с выбором:", body: "стремление учесть интересы всех сторон и никого не обидеть иногда затягивает принятие личных решений." },
                    { lead: "Подавление неудобных эмоций:", body: "желание сохранить внешнюю вежливость и «мир любой ценой» способно приводить к тому, что реальное недовольство копится внутри, а не проговаривается вовремя." },
                    { lead: "Рассеивание ресурса на чужие дела:", body: "риск слишком активно вовлекаться в коллективные задачи и ожидания окружения в ущерб собственным границам и личному отдыху." }
                ]
            },
            rulerStrengths: {
                title: "Сильные стороны",
                items: [
                    { lead: "Высокая интуитивная точность в сложных ситуациях:", body: "Марс в Раке и 8-м доме помогает тонко чувствовать скрытые процессы, вовремя замечать риски и защищать то, что действительно дорого — семью, активы и личную безопасность." },
                    { lead: "Способность мобилизоваться в кризис:", body: "в нестандартных или напряжённых обстоятельствах появляется внутренняя выносливость, собранность и готовность действовать решительно, но без лишней суеты." },
                    { lead: "Практичная работа с общими ресурсами:", body: "удачное положение для наведения порядка в совместных финансах, инвестициях, страховках, кредитах или долгосрочных обязательствах." },
                    { lead: "Импульс к расширению горизонтов:", body: "близость к куспиду 9-го дома добавляет энергии для обучения, пересмотра устаревших убеждений, поездок и выхода за пределы привычного масштаба задач." }
                ]
            },
            rulerRisks: {
                title: "Риски",
                items: [
                    { lead: "Эмоциональная импульсивность в спорах:", body: "в знаке Рака Марс склонен реагировать на критику или давление слишком лично, из-за чего возможны обидчивость, пассивная агрессия или резкие защитные реакции." },
                    { lead: "Напряжение вокруг денег и контроля:", body: "8-й дом может обострять тему распределения общих ресурсов, долгов или границ в партнёрстве, если договорённости не проговорены заранее." },
                    { lead: "Склонность к внутреннему перегреву:", body: "попытка действовать из чувства тревоги или стремление всё обезопасить способны быстро истощать нервную систему." },
                    { lead: "Резкость в отстаивании взглядов:", body: "влияние 9-го дома иногда провоцирует споры «из принципа», когда желание доказать свою правоту мешает спокойно услышать другую сторону." }
                ]
            },
            aspectGrandTrine: {
                title: "Большой Воздушный Тригон и фигура «Парус»",
                items: [
                    {
                        note: "Меркурий (4°39′ Весов), Уран (5°42′ Близнецов) и Плутон (3°19′ Водолея) образуют мощный тригон, который замыкается в «Парус» на Нептун (3°21′ Овна) в 4-м доме (через оппозицию Меркурия к Нептуну и секстили Нептуна к Урану и Плутону)."
                    },
                    {
                        body: "Это сильный интеллектуальный ресурс года: он помогает находить нестандартные решения, гибко договариваться и быстро перестраиваться. Точка внимания здесь — оппозиция Меркурия и Нептуна, которая требует проверять факты и не полагаться на домыслы в важных вопросах."
                    }
                ]
            },
            aspectSunMars: {
                title: "Секстиль Солнца и Марса",
                items: [
                    {
                        body: "Точный аспект между 10-м и 8-м домами даёт практичную выносливость, собранность и умение спокойно переводить рабочие планы в конкретные действия."
                    }
                ]
            },
            aspectMoonTense: {
                title: "Напряжённые аспекты Луны",
                items: [
                    {
                        body: "Квадрат к Марсу и оппозиция к ретроградному Сатурну в 12°53′ Овна обозначают главную зону эмоционального напряжения. Возможны моменты усталости, внутреннего конфликта между «хочу» и «надо» или ощущения повышенной нагрузки. При этом секстиль Луны к Юпитеру (16°16′ Льва в 9-м доме) работает как мягкая страховка, помогая возвращать оптимизм через обучение, новые впечатления и широкий взгляд на происходящее."
                    }
                ]
            },
            aspectVenusSquare: {
                title: "Квадрат Венеры",
                items: [
                    {
                        body: "Квадрат Венеры (1°58′ Скорпиона, 12-й дом) к Плутону усиливает глубину личных переживаний и скрытых процессов в теме чувств и финансов — здесь особенно важны честность с собой и бережное отношение к собственному ресурсу."
                    }
                ]
            },
            spAsc: {
                title: "Солярный Асцендент",
                items: [
                    { body: "Солярный Асцендент (15°21′ Скорпиона) на куспиде 10-го натального дома (рядом с натальным МС в 17°58′ Скорпиона): главный вектор года бьёт прямо в тему статуса, карьеры, репутации и больших жизненных целей. Личная инициатива в этом цикле напрямую работает на укрепление позиций." }
                ]
            },
            spSun: {
                title: "Солярное Солнце и Меркурий",
                items: [
                    { body: "Солярное Солнце (20°42′ Девы) и Меркурий (4°39′ Весов) в 8-м натальном доме: энергия года затрагивает глубокую внутреннюю перестройку, работу с общими финансами, налогами, инвестициями, психологией и умением уверенно действовать в сложных, нестандартных ситуациях." }
                ]
            },
            spMoon: {
                title: "Солярная Луна и Венера",
                items: [
                    { body: "Солярная Луна (19°35′ Весов) на куспиде 9-го натального дома (20°17′ Весов) и Венера (1°58′ Скорпиона) в 9-м натальном доме: эмоциональный отклик и поиск красоты в этом году связаны с расширением горизонтов — поездками, обучением, сменой окружения, контактами с заграницей или пересмотром прежних убеждений." }
                ]
            },
            spJupiter: {
                title: "Солярный Юпитер и Марс",
                items: [
                    { body: "Солярные Юпитер (16°16′ Льва) и Марс (21°11′ Рака) в 7-м натальном доме: год заметно активирует сферу партнёрства (личного и делового), открытых договорённостей и взаимодействия с другими людьми — здесь много и энергии, и новых возможностей." }
                ]
            },
            spSaturnNeptune: {
                title: "Солярные ретроградные Сатурн и Нептун",
                items: [
                    { body: "Солярные ретроградные Сатурн (12°53′ Овна) и Нептун (3°21′ Овна) во 2-м натальном доме (на подходе к 3-му): темы личных доходов, самооценки и материальной устойчивости требуют в этом году системности, трезвого расчёта и наведения порядка в повседневных ресурсах." }
                ]
            },
            spPluto: {
                title: "Солярный Плутон",
                items: [
                    { body: "Солярный Плутон (3°19′ Водолея) в 1-м натальном доме: запускает глубокое, постепенное обновление личного имиджа, способа заявлять о себе и внутренней опоры." }
                ]
            },
            spUranus: {
                title: "Солярный Уран",
                items: [
                    { body: "Солярный Уран (5°42′ Близнецов) в 4-м натальном доме (вблизи куспида 5-го): привносит перемены или свежий взгляд в домашний уклад, семейную обстановку и вопросы, связанные с детьми и личным творчеством." }
                ]
            },
            npSaturnUranus: {
                title: "Натальный Сатурн и Уран",
                items: [
                    { body: "Натальный Сатурн (23°24′ Скорпиона) и Уран (14°10′ Стрельца) в 1-м доме соляра: управитель натального Асцендента (Сатурн) попадает прямо в 1-й дом года — это включает режим взрослой собранности, самодисциплины и опоры на себя. Уран на границе 2-го дома добавляет готовность нестандартно решать финансовые вопросы." }
                ]
            },
            npVirgoGroup: {
                title: "Натальные Луна, Марс, Меркурий и Солнце",
                items: [
                    { body: "Натальные Луна (3°56′ Девы), Марс (2°13′ Девы), Меркурий (12°26′ Девы) и Солнце (20°42′ Девы) в 10-м доме соляра: почти весь натальный стеллиум в Деве поднимается к вершине карты года. Природная аналитичность, практичность, внимание к деталям и трудолюбие становятся главным инструментом для достижения внешних результатов." }
                ]
            },
            npVenus: {
                title: "Натальная Венера",
                items: [
                    { body: "Натальная Венера (19°38′ Льва) в 9-м доме соляра: природное чувство вкуса, достоинства и желание яркости включаются через путешествия, обучение, культурные впечатления и расширение кругозора." }
                ]
            },
            npPluto: {
                title: "Натальный Плутон",
                items: [
                    { body: "Натальный Плутон (3°00′ Скорпиона) в 12-м доме соляра: врождённая внутренняя глубина и выносливость работают «за кулисами» — помогая тихо перерабатывать сложные переживания и отпускать отжившее без внешней драмы." }
                ]
            },
            npJupiter: {
                title: "Натальный Юпитер",
                items: [
                    { body: "Натальный Юпитер (7°45′ Водолея) в 3-м доме соляра: природная широта взглядов и дружелюбие проявляются через общение, обучение, новые контакты и повседневную логистику." }
                ]
            },
            snAcMc: {
                title: "Соединение AC/MC",
                items: [
                    { body: "Солярный Асцендент (15°21′ Скорпиона) в соединении с натальным МС (17°58′ Скорпиона): один из самых сильных показателей года — личный настрой и внешние амбиции совпадают, давая шанс сделать заметный шаг в статусе или важном жизненном проекте." }
                ]
            },
            snMcMoon: {
                title: "Соединение MC/Луна",
                items: [
                    { body: "Солярный МС (4°21′ Девы) в точном соединении с натальной Луной (3°56′ Девы) и рядом с натальным Марсом (2°13′ Девы): цели этого года не формальны — они будут проживаться очень лично и эмоционально, требуя живого, активного участия." }
                ]
            },
            snJupVen: {
                title: "Соединение Юпитер/Венера",
                items: [
                    { body: "Солярный Юпитер (16°16′ Льва) в соединении с натальной Венерой (19°38′ Льва): тёплый и щедрый аспект года. Обычно приносит удачные стечения обстоятельств в партнёрстве, приятные знакомства, рост привлекательности, вдохновение или финансовые бонусы." }
                ]
            },
            snVenPlu: {
                title: "Соединение Венера/Плутон",
                items: [
                    { body: "Солярная Венера (1°58′ Скорпиона) в точном соединении с натальным Плутоном (3°00′ Скорпиона): глубокий триггер в теме чувств и ценностей. Год может принести сильное эмоциональное обновление, пересмотр привязанностей и более честный взгляд на личные и финансовые границы." }
                ]
            },
            snSatAc: {
                title: "Квадрат Сатурн/AC",
                items: [
                    { body: "Солярный Сатурн (12°53′ Овна) в точном квадрате к натальному Асценденту (13°51′ Козерога): аспект проверки на прочность. Поскольку Сатурн управляет натальной картой Даши, этот квадрат подталкивает к зрелым решениям, отказу от лишней нагрузки и более чёткому выстраиванию личных правил." }
                ]
            },
            snMarsSun: {
                title: "Секстиль Марс/Солнце",
                items: [
                    { body: "Солярный Марс (21°11′ Рака) в точном секстиле к натальному Солнцу (20°42′ Девы): практичная поддержка — даёт достаточно энергии и выносливости, чтобы спокойно переводить планы года в реальные действия." }
                ]
            }
        }
    }
};