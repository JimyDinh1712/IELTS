// Global State
let currentTask = 1;
let currentFontSize = 14;
let secondsElapsed = 0;
let timerInterval = null;
let currentActiveVocabTab = null;
let currentPart2Topic = 'education';

const userAnswers = { task1: '', task2: '' };
const userPrompts = { task1: '', task2: '' };

// DOM Elements
const textArea = document.getElementById('writing-area');
const promptArea = document.getElementById('custom-prompt-area');
const wordCountEl = document.getElementById('word-count');
const timerEl = document.getElementById('timer');

// ==========================================
// 1. DỮ LIỆU TEMPLATES (PART 1 & PART 2)
// ==========================================
const templates = {
    // --- PART 1 ---
    chart_time: `The line graph (chart, bar chart, pie chart, table) illustrates (compares) the proportion (percentage, figure for, number of, amount of) [Object] in [number] different categories between [Year A] and [Year B] (from [Year A] to [Year B]).

Overall, the chart shows clear differences among categories. [Category A] consistently recorded the highest percentage of [Obj], while [Category B] remained the least engaged throughout the period. Although some fluctuations occurred, most categories followed a largely stable pattern, with the exception of a moderate downward trend in [Category].

Body 1: From [Year A] to [Year F], categories displayed contrasting patterns. [Category A] experienced a slight rise from around [NUMBER] to just [NUMBER] in [Year B], before declining noticeably to [NUMBER] by [Year F]. In contrast, [Category C] saw a sharp decrease from just [NUMBER] to [NUMBER] in [Year C], followed by a strong recovery, reaching approximately [NUMBER] by [Year F]. [Category B] consistently had the lowest figures, starting at [NUMBER], rising gradually to just [NUMBER] in [Year D], and then falling marginally to [NUMBER] in [Year F].

Body 2: Between [Year F] and [Year Z], a mild downward trend was observed across all categories. [Category A] continued to decline, reaching just [NUMBER] by the end of the period. [Category C] remained broadly stable during the early years, before falling slightly to finish at [NUMBER]. Meanwhile, [Category B] also experienced a small decrease after a decade of stability, ending at just [NUMBER], the lowest percentage among all categories.`,

    chart_trend: `The line graph (chart, bar chart, pie chart, table) illustrates (compares) the proportion (percentage, figure for, number of, amount of) [Object] in [number] different categories between [Year A] and [Year B] (from [Year A] to [Year B]).

Overall, the chart shows clear differences among categories. [Category A] consistently recorded the highest percentage of [Obj], while [Category B] remained the least engaged throughout the period. Although some fluctuations occurred, most categories followed a largely stable pattern, with the exception of a moderate downward trend in [Category].

Body 1: At the beginning of the period, the proportion of [Category A] stood at just [NUMBER], the highest value on the graph. This figure rose gradually to around [NUMBER] by [Year B], before falling steadily to slightly above [NUMBER] in [Year Z]. In contrast, [Category B] started at approximately [NUMBER], increased sharply to just over [NUMBER] in [Year B], remained relatively stable for the following [number] years, and then declined marginally to just above [NUMBER] by the end of the period.

Body 2: Regarding [Category B], (both) began the period at over [NUMBER] and experienced a (similar) decline to below [NUMBER] in [Year B]. Afterward, both categories saw notable growth, rising to nearly [NUMBER] and around [NUMBER] (, respectively). Their proportions then remained broadly stable before ending at just above [NUMBER] (for the younger group and approximately [NUMBER] for the older one) in [Year Z].`,

    process_manmade: `The illustration demonstrates how [A] is produced (from [X] materials).

Overall, it consists of [Total Number] interconnected stages, beginning with [First Step] and ending with [Final Step] (, forming a continuous cycle).

Body 1:
The first [Number] stages involve the conversion of raw materials. Initially, [raw material] is [verb - passive / Step 1]. Following this, it is [processed / transported / treated] before being [next step]. In the subsequent stages, [further processes] take place. [Step...] then [action] and prepared for further processing.

Body 2:
The remaining stages ultimately lead to the production of [B]. [Step...]. Finally, the finished product is [packaged / delivered / distributed] to [place] (, thus completing and renewing the cycle).`,

    process_natural: `The illustration demonstrates how [A] is developed / formed / evolved (from [X]).

Overall, the process consists of several interconnected stages, beginning with [First Step] and ending with [Final Step] (, forming a continuous cycle).

Body 1:
The first [Number] stages involve [initial developments]. Initially, [Step 1]. [Step...] then [action]...

Body 2:
The remaining stages ultimately lead to [the fully developed state / final result]. [Step...]. Finally, [Final step], thereby completing the cycle / process.`,

    map: `The [number] maps (drawings) illustrate (demonstrate) how [Place Name] has changed (developed) over a period of [Time frame] years (between [Year A] and [Year B]).

Overall, the area has undergone a significant transformation, shifting from a (past main feature, e.g. a predominantly rural/industrial) area to a more (present main feature, e.g. a more urbanised/recreation-oriented) region. 

The key changes include:
- The expansion of [housing]
- The introduction of [new amenities/buildings]
- The [complete] disappearance (elimination) of [farming and fishing activities]

Body 1: Past Layout
In [earlier year], [the northeastern section / northern side] was primarily used for / was mainly occupied by [land use]. [Location A] was dominated by [feature], while [Location B] contained / featured [another feature]. A [road/river/railway] ran [direction], dividing the area into [two/three] sections. The [residential/commercial] area consisted of [details of housing or buildings]. To the [north/south/east/west], [shops, hotels, markets] were located, while [natural/industrial features] were found in / was situated [specific position].

Body 2: Present Layout
At present, many of these features have been replaced or upgraded. The former [old feature] has been converted into [new feature]. The [residential/commercial] area has expanded significantly, with [new housing/roads/facilities] added. Furthermore, [old facilities] have been replaced by [new facilities], while [another feature] has been removed entirely. As a result, the area is now far more [modern/recreational/urban] than in the past.`,

    // --- PART 2 ---
    band5_65: `In recent years, [TOPIC] has become a very popular topic of discussion. People have different views about whether this is a good or bad thing. In my opinion, I believe that [NÊU QUAN ĐIỂM HOẶC DỰ ĐOÁN]. This essay will discuss both sides of the issue and give my own perspective.

Body 1:
To begin with, there are several reasons why some people support/think about [KHÍA CẠNH 1]. The main reason is that [GIẢI THÍCH CHUNG]. This means that [GIẢI THÍCH CHI TIẾT HƠN]. A clear example of this is [VÍ DỤ]. Consequently, this leads to many positive/negative impacts on our daily lives.

Body 2:
On the other hand, there are also some arguments against this idea, or some other aspects to consider. Firstly, [KHÍA CẠNH 2/VẤN ĐỀ 2]. This often happens because [NGUYÊN NHÂN/LÝ DO]. For example, [VÍ DỤ]. However, I believe that this can be solved if we take some actions, such as [GIẢI PHÁP]. By doing this, we can reduce the negative effects and make it better.

Conclusion:
In conclusion, while there are some concerns about [TOPIC], I think that the benefits outweigh the drawbacks if we manage it well. It is important for both individuals and the government to work together to find the best solutions for this issue.`,

    band65_plus: `In recent years, [TOPIC] has attracted increasing attention. While there are differing views regarding [THIS ISSUE], it is my view that [IT] represents a largely positive development overall, provided that it is appropriately managed. This essay will examine the issue in greater detail.

Body 1:
One key aspect of this issue is that [MAIN POINT 1]. This can be largely attributed to [CAUSE / EXPLANATION], which consequently leads to [EFFECT OR OUTCOME]. For instance, [SPECIFIC EXAMPLE], which clearly illustrates this tendency in practice.

Body 2:
Another important consideration is that [MAIN POINT 2]. In this sense, [FURTHER EXPLANATION], resulting in [IMPACT OR CONSEQUENCE]. However, this issue can be addressed by [SOLUTION / MITIGATING FACTOR], which may help reduce [ITS NEGATIVE EFFECTS].

Conclusion:
In conclusion, despite the challenges associated with this issue, it is reasonable to regard it as a largely positive development. As long as it is carefully managed through appropriate actions at both individual and governmental levels, its long-term benefits are likely to outweigh any potential drawbacks.`,

    nhat_huy: `Over the past few years, [TOPIC] has attracted increasing attention. While there are differing views regarding [THIS ISSUE], it is my view that [IT] represents a largely positive development overall, provided that it is appropriately managed. This essay will examine the issue in greater detail.

Body 1:
A primary dimension to consider is that [MAIN POINT 1]. This can be largely attributed to [CAUSE / EXPLANATION], which consequently leads to [EFFECT OR OUTCOME]. For instance, [SPECIFIC EXAMPLE], which clearly illustrates this tendency in practice.

Body 2:
Another important consideration is that [MAIN POINT 2]. In this sense, [FURTHER EXPLANATION], resulting in [IMPACT OR CONSEQUENCE]. Nevertheless, this issue can be addressed by [SOLUTION / MITIGATING FACTOR], which may help reduce [ITS NEGATIVE EFFECTS].

Conclusion:
To sum up, despite the challenges associated with this issue, it is reasonable to regard it as a largely positive development. As long as it is carefully managed through appropriate actions at both individual and governmental levels, its long-term benefits are likely to outweigh any potential drawbacks.`,

    dang_khoa: `In recent years, [TOPIC] has attracted increasing attention. While there are differing views regarding [THIS ISSUE], it is my view that [IT] represents a largely positive development overall, provided that it is appropriately managed. This essay will explore the factors behind this position.

Body 1:
First and foremost, [MAIN POINT 1]. This can be largely attributed to [CAUSE / EXPLANATION], which consequently leads to [EFFECT OR OUTCOME]. For instance, [SPECIFIC EXAMPLE], which clearly illustrates this tendency in practice.

Body 2:
Another important consideration is that [MAIN POINT 2]. In this sense, [FURTHER EXPLANATION], resulting in [IMPACT OR CONSEQUENCE]. Be that as it may, this issue can be addressed by [SOLUTION / MITIGATING FACTOR], which may help reduce [ITS NEGATIVE EFFECTS].

Conclusion:
In conclusion, despite the challenges associated with this issue, it is reasonable to regard it as a largely positive development. As long as it is carefully managed through appropriate actions at both individual and governmental levels, its long-term benefits are likely to outweigh any potential drawbacks.`,

    band80: `In recent years, [TOPIC] has drawn growing attention. While opinions on this issue vary, it is my view that it can be regarded as a largely positive/negative development, provided that it is managed in an effective and responsible manner. This essay will explore the issue in more depth.

Body 1:
One notable aspect of this issue is that [MAIN POINT 1]. This can largely be attributed to [CAUSE / EXPLANATION], which in turn gives rise to [EFFECT OR OUTCOME]. For instance, [SPECIFIC EXAMPLE], demonstrating how this phenomenon operates in real-world contexts.

Body 2:
Another factor worth considering is that [MAIN POINT 2]. In this regard, [FURTHER EXPLANATION], resulting in [IMPACT OR CONSEQUENCE]. Nevertheless, these challenges can be mitigated through [SOLUTION / MITIGATING MEASURE], which may help limit the associated negative effects.

Conclusion:
In conclusion, despite the challenges associated with this issue, it is reasonable to regard it as a largely positive development. As long as it is carefully managed through appropriate actions at both individual and governmental levels, its long-term benefits are likely to outweigh any potential drawbacks.`,

    bandMinh: `In recent years, [TOPIC] has become a very popular topic of discussion. People have different views about whether this is a good or bad thing. In my opinion, I believe that [NÊU QUAN ĐIỂM HOẶC DỰ ĐOÁN]. This essay will discuss both sides of the issue and give my own perspective.
Body 1:
One key aspect of this issue is that [MAIN POINT 1]. The main reason is that [GIẢI THÍCH CHUNG]. This means that [GIẢI THÍCH CHI TIẾT HƠN]. For instance, [SPECIFIC EXAMPLE]. Consequently, this leads to many positive/negative impacts on our daily lives.

Body 2:
Another important consideration is that [MAIN POINT 2]. In this sense, [FURTHER EXPLANATION], resulting in [IMPACT OR CONSEQUENCE]. However, I believe that this can be solved if we take some actions, such as [SOLUTION / MITIGATING FACTOR]. By doing this, we can reduce the negative effects and make it better.
Conclusion:
In conclusion, while there are some concerns about [TOPIC], I think that the benefits outweigh the drawbacks if we manage it well. It is important for both individuals and the government to work together to find the best solutions for this issue.`
};

// ==========================================
// 2. DỮ LIỆU TỪ VỰNG PART 1
// ==========================================
const vocabData = {
    chart: `
        <div class="vocab-section-title">Động từ Tăng / Giảm</div>
        <span class="vocab-item" onclick="insertVocab('increase')">increase</span>
        <span class="vocab-item" onclick="insertVocab('rise')">rise</span>
        <span class="vocab-item" onclick="insertVocab('grow')">grow</span>
        <span class="vocab-item" onclick="insertVocab('climb')">climb</span>
        <span class="vocab-item" onclick="insertVocab('surge')">surge</span>
        <span class="vocab-item" onclick="insertVocab('soar')">soar</span>
        <span class="vocab-item" onclick="insertVocab('decrease')">decrease</span>
        <span class="vocab-item" onclick="insertVocab('fall')">fall</span>
        <span class="vocab-item" onclick="insertVocab('drop')">drop</span>
        <span class="vocab-item" onclick="insertVocab('decline')">decline</span>
        <span class="vocab-item" onclick="insertVocab('plunge')">plunge</span>

        <div class="vocab-section-title">Tính từ & Trạng từ mức độ</div>
        <span class="vocab-item" onclick="insertVocab('dramatic / dramatically')">dramatic / dramatically</span>
        <span class="vocab-item" onclick="insertVocab('sharp / sharply')">sharp / sharply</span>
        <span class="vocab-item" onclick="insertVocab('significant / significantly')">significant / significantly</span>
        <span class="vocab-item" onclick="insertVocab('substantial / substantially')">substantial / substantially</span>
        <span class="vocab-item" onclick="insertVocab('steady / steadily')">steady / steadily</span>
        <span class="vocab-item" onclick="insertVocab('gradual / gradually')">gradual / gradually</span>
        <span class="vocab-item" onclick="insertVocab('slight / slightly')">slight / slightly</span>

        <div class="vocab-section-title">Dao động & Đỉnh / Đáy</div>
        <span class="vocab-item" onclick="insertVocab('fluctuate around')">fluctuate around</span>
        <span class="vocab-item" onclick="insertVocab('remain stable / steady')">remain stable / steady</span>
        <span class="vocab-item" onclick="insertVocab('reach a peak of')">reach a peak of</span>
        <span class="vocab-item" onclick="insertVocab('hit a low of')">hit a low of</span>
    `,

    map: `
        <div class="vocab-section-title">Giới từ vị trí</div>
        <span class="vocab-item" onclick="insertVocab('in the north of the...')">in the north of the...</span>
        <span class="vocab-item" onclick="insertVocab('at the northern gate of the campus')">at the northern gate of the campus</span>
        <span class="vocab-item" onclick="insertVocab('runs from the north to the south')">runs from the north to the south</span>
        <span class="vocab-item" onclick="insertVocab('is to the north of the barn')">is to the north of the barn</span>
        <span class="vocab-item" onclick="insertVocab('is on the north edge of the campus')">is on the north edge of the campus</span>

        <div class="vocab-section-title">Vị trí tương đối</div>
        <span class="vocab-item" onclick="insertVocab('A is to the west / left of B')">A is to the west / left of B</span>
        <span class="vocab-item" onclick="insertVocab('A is in front of B')">A is in front of B</span>
        <span class="vocab-item" onclick="insertVocab('A is directly opposite B')">A is directly opposite B</span>
        <span class="vocab-item" onclick="insertVocab('A is in close proximity to B')">A is in close proximity to B</span>
        <span class="vocab-item" onclick="insertVocab('A is parallel to B')">A is parallel to B</span>
        <span class="vocab-item" onclick="insertVocab('A is surrounded by B(s)')">A is surrounded by B(s)</span>
        <span class="vocab-item" onclick="insertVocab('A is in the east / on the left-hand side of the map')">A is in the east / on the left-hand side of (the map)</span>

        <div class="vocab-section-title">Hiện trạng & Động từ biến đổi</div>
        <span class="vocab-item" onclick="insertVocab('be primarily used for')">be primarily used for</span>
        <span class="vocab-item" onclick="insertVocab('be mainly occupied by')">be mainly occupied by</span>
        <span class="vocab-item" onclick="insertVocab('be dominated by')">be dominated by</span>
        <span class="vocab-item" onclick="insertVocab('built / constructed / erected')">built / constructed / erected</span>
        <span class="vocab-item" onclick="insertVocab('renovated / reconstructed / modernized')">renovated / reconstructed / modernized</span>
        <span class="vocab-item" onclick="insertVocab('converted / transformed into')">converted / transformed into</span>
        <span class="vocab-item" onclick="insertVocab('replaced by')">replaced by</span>
        <span class="vocab-item" onclick="insertVocab('extended / expanded / widened')">extended / expanded / widened</span>
        <span class="vocab-item" onclick="insertVocab('demolished / flattened / knocked down')">demolished / flattened / knocked down</span>
    `,

    process: `
        <div class="vocab-section-title">Từ nối thứ tự</div>
        <span class="vocab-item" onclick="insertVocab('first of all')">First of all</span>
        <span class="vocab-item" onclick="insertVocab('initially')">Initially</span>
        <span class="vocab-item" onclick="insertVocab('at the first stage')">At the first stage</span>
        <span class="vocab-item" onclick="insertVocab('subsequently')">Subsequently</span>
        <span class="vocab-item" onclick="insertVocab('following this')">Following this</span>
        <span class="vocab-item" onclick="insertVocab('after which')">After which</span>
        <span class="vocab-item" onclick="insertVocab('once ... is completed')">Once ... is completed</span>
        <span class="vocab-item" onclick="insertVocab('simultaneously')">Simultaneously</span>
        <span class="vocab-item" onclick="insertVocab('finally')">Finally</span>
        <span class="vocab-item" onclick="insertVocab('culminating in')">Culminating in</span>
    `
};

// ==========================================
// 2B. MAIN POINTS PART 2 (4 TÍCH CỰC + 4 TIÊU CỰC)
// ==========================================
const topicMainPoints = {
    education: {
        label: 'Education',
        mp1: [
            {
                title: 'Pos 1 – Career & Adaptability',
                mp: 'it equips learners with domain-specific competencies and practical adaptability demanded by knowledge-intensive labor markets.',
                cause: 'outcome-based curricula that integrate rigorous theory with experiential learning',
                effect: 'graduates command stronger employability and transition seamlessly across evolving industries'
            },
            {
                title: 'Pos 2 – Cognitive & Critical Growth',
                mp: 'it cultivates analytical rigor, intellectual autonomy, and creative problem-solving among emerging generations.',
                cause: 'inquiry-driven pedagogy that exposes students to multifaceted arguments and ambiguity',
                effect: 'individuals exercise sounder judgment in both civic and professional spheres'
            },
            {
                title: 'Pos 3 – Social Mobility & Equity',
                mp: 'it narrows socioeconomic gaps by providing merit-based pathways into higher-income professions.',
                cause: 'accessible scholarships, standardized foundations, and digital learning portals',
                effect: 'talented youths from modest backgrounds achieve upward mobility across generations'
            },
            {
                title: 'Pos 4 – Civic Engagement & Innovation',
                mp: 'it accelerates scientific literacy and responsible participation in democratic and community life.',
                cause: 'interdisciplinary projects emphasizing evidence evaluation and collaborative research',
                effect: 'societies generate sustainable technological and institutional innovations'
            }
        ],
        mp2: [
            {
                title: 'Neg 1 – Academic Burnout',
                mp: 'it can impose unsustainable academic pressure, precipitating chronic psychological distress and somatic health issues.',
                explanation: 'high-stakes testing regimes, hyper-competition, and interlocking parental expectations',
                impact: 'students experience sleep deprivation, anxiety disorders, and early disengagement',
                solution: 'diversifying continuous assessment and expanding school-based mental health provision'
            },
            {
                title: 'Neg 2 – Credential Inflation & Mismatch',
                mp: 'it frequently prioritizes rote memorization over transferable life skills, creating a pronounced school-to-work mismatch.',
                explanation: 'legacy syllabi that lag behind workplace automation and interdisciplinary demands',
                impact: 'degree holders struggle to execute real-world tasks despite formal credentials',
                solution: 'embedding structured apprenticeships, vocational pathways, and employer co-design'
            },
            {
                title: 'Neg 3 – Rising Financial Debt',
                mp: 'it can saddle households with long-term debt burdens that delay major life milestones.',
                explanation: 'escalating tuition fees paired with uneven wage returns across majors',
                impact: 'young adults postpone homeownership, family formation, and entrepreneurship',
                solution: 'expanding income-contingent financing and low-cost public vocational tracks'
            },
            {
                title: 'Neg 4 – Urban–Rural Quality Divide',
                mp: 'it often reinforces geographic inequality when funding concentrates in metropolitan institutions.',
                explanation: 'disparities in teacher retention, lab infrastructure, and broadband access',
                impact: 'rural learners face constrained opportunities and persistent brain drain',
                solution: 'targeting equalization grants, hardship allowances, and hybrid mentoring programs'
            }
        ]
    },
    government: {
        label: 'Government & Society',
        mp1: [
            {
                title: 'Pos 1 – Public Goods & Welfare',
                mp: 'it underpins macroeconomic stability by financing foundational infrastructure and counter-cyclical social protection.',
                cause: 'progressive fiscal capacity and multi-year public capital allocation',
                effect: 'living standards rise while households remain buffered against exogenous shocks'
            },
            {
                title: 'Pos 2 – Civic Cohesion & Rule of Law',
                mp: 'it reinforces social trust by codifying impartial norms, property rights, and inclusive public institutions.',
                cause: 'judicial independence, transparent governance, and participatory civic mechanisms',
                effect: 'long-term investment flourishes and intergroup friction is resolved peacefully'
            },
            {
                title: 'Pos 3 – Market Correction & Safety',
                mp: 'it remedies market failures by setting enforceable standards for consumer protection, labor, and emissions.',
                cause: 'evidence-based regulatory oversight where private incentives underprice externalities',
                effect: 'communities experience safer workplaces, cleaner air, and higher product reliability'
            },
            {
                title: 'Pos 4 – Crisis & Disaster Coordination',
                mp: 'it enables rapid, large-scale mobilization during pandemics, recessions, and climate emergencies.',
                cause: 'centralized logistics, reserve funds, and cross-agency emergency protocols',
                effect: 'casualties and economic contractions are substantially curtailed'
            }
        ],
        mp2: [
            {
                title: 'Neg 1 – Fiscal Strain & Debt',
                mp: 'it can entrench bureaucratic inertia while compounding sovereign debt obligations.',
                explanation: 'fragmented regulatory approvals, short-term electoral incentives, and unfunded entitlements',
                impact: 'private enterprise slows and future budgets are crowded out by debt servicing',
                solution: 'instituting sunset clauses, independent fiscal councils, and digitized service delivery'
            },
            {
                title: 'Neg 2 – Overreach & Polarization',
                mp: 'it risks eroding civil liberties and deepening ideological polarization when authority outpaces accountability.',
                explanation: 'expansive surveillance powers paired with algorithmic echo chambers',
                impact: 'public dissent chills and consensus on shared national priorities fractures',
                solution: 'mandating judicial warrants, algorithmic transparency, and cross-partisan civic forums'
            },
            {
                title: 'Neg 3 – Regulatory Distortion',
                mp: 'it can inadvertently stifle competition and protect incumbent monopolies.',
                explanation: 'complex compliance barriers that disproportionately burden small and medium enterprises',
                impact: 'consumer choices narrow and price pressures persist across essential sectors',
                solution: 'simplifying licensing sandboxes and conducting regular competition impact reviews'
            },
            {
                title: 'Neg 4 – Policy Implementation Gap',
                mp: 'it frequently suffers from weak last-mile execution despite ambitious statutory targets.',
                explanation: 'under-resourced local agencies, data silos, and inconsistent enforcement',
                impact: 'public skepticism deepens as announced reforms fail to materialize on the ground',
                solution: 'tying intergovernmental transfers to audited outcomes and open citizen dashboards'
            }
        ]
    },
    technology: {
        label: 'Technology',
        mp1: [
            {
                title: 'Pos 1 – Operational Efficiency',
                mp: 'it streamlines complex workflows and automates repetitive processes across capital- and labor-intensive sectors.',
                cause: 'converging advances in artificial intelligence, cloud infrastructure, and edge automation',
                effect: 'organizations reallocate human capital toward high-value innovation and strategic execution'
            },
            {
                title: 'Pos 2 – Access & Democratization',
                mp: 'it lowers entry barriers to specialized expertise, diagnostics, and educational resources worldwide.',
                cause: 'ubiquitous connectivity and open-source digital ecosystems',
                effect: 'under-resourced communities capture economic and learning opportunities once confined to metropolitan hubs'
            },
            {
                title: 'Pos 3 – Scientific & Medical Acceleration',
                mp: 'it compresses discovery timelines in materials science, climate modeling, and precision medicine.',
                cause: 'high-throughput simulation and multimodal data synthesis',
                effect: 'clinicians and engineers deploy targeted interventions faster and at lower unit cost'
            },
            {
                title: 'Pos 4 – Global Collaboration & Trade',
                mp: 'it reduces transaction friction across borders, enabling remote teams and micro-exports.',
                cause: 'real-time translation, interoperable payment rails, and cloud collaboration suites',
                effect: 'smaller firms integrate into global value chains with minimal fixed overhead'
            }
        ],
        mp2: [
            {
                title: 'Neg 1 – Privacy & Cybersecurity Risk',
                mp: 'it amplifies surveillance exposure and systemic cybersecurity vulnerabilities across critical infrastructure.',
                explanation: 'aggressive behavioral tracking, legacy architectures, and state-grade threat actors',
                impact: 'citizens confront identity compromise, financial losses, and declining institutional trust',
                solution: 'enforcing privacy-by-design mandates, statutory audits, and rigorous digital security literacy'
            },
            {
                title: 'Neg 2 – Labor Displacement',
                mp: 'it can trigger structural unemployment and hollow out entry-level career ladders.',
                explanation: 'algorithmic substitution of routine cognitive and clerical functions',
                impact: 'mid-skilled workers face prolonged wage stagnation and widening income disparities',
                solution: 'financing portable reskilling accounts, wage insurance, and public-private training compacts'
            },
            {
                title: 'Neg 3 – Attention Erosion & Misinfo',
                mp: 'it degrades sustained concentration and accelerates the spread of synthetic misinformation.',
                explanation: 'engagement-maximizing recommendation feeds and low-cost generative media',
                impact: 'public discourse fragments and electoral or health decisions become more vulnerable to manipulation',
                solution: 'requiring cryptographic provenance labels and reforming platform liability incentives'
            },
            {
                title: 'Neg 4 – Winner-Take-All Concentration',
                mp: 'it tends to concentrate economic rents and compute power within a handful of dominant firms.',
                explanation: 'network effects, proprietary datasets, and capital-intensive hardware moats',
                impact: 'market dynamism weakens and geopolitical dependencies intensify',
                solution: 'promoting interoperability standards, antitrust enforcement, and shared research infrastructure'
            }
        ]
    },
    health: {
        label: 'Health & Lifestyle',
        mp1: [
            {
                title: 'Pos 1 – Preventive Vitality',
                mp: 'it bolsters physiological resilience, immune function, and sustained cognitive performance across the lifespan.',
                cause: 'habitual adherence to nutrient-dense diets, aerobic conditioning, and circadian sleep hygiene',
                effect: 'populations enjoy longer healthspans and lower absenteeism'
            },
            {
                title: 'Pos 2 – Psychosocial Balance',
                mp: 'it fortifies emotional regulation and buffers individuals against chronic occupational strain.',
                cause: 'protective boundaries, restorative leisure, and dense community networks',
                effect: 'rates of mood disorders decline alongside measurable gains in workplace retention'
            },
            {
                title: 'Pos 3 – Productivity & Fiscal Savings',
                mp: 'it reduces avoidable hospitalizations and preserves working-age economic output.',
                cause: 'early screening, vaccination coverage, and workplace ergonomics',
                effect: 'healthcare systems divert scarce budgets from acute rescue to primary prevention'
            },
            {
                title: 'Pos 4 – Digital Diagnostics & Equity',
                mp: 'it extends timely triage and chronic-disease monitoring to remote populations.',
                cause: 'telemedicine platforms, wearable biosensors, and standardized clinical protocols',
                effect: 'patients catch complications earlier without burdensome travel'
            }
        ],
        mp2: [
            {
                title: 'Neg 1 – Non-Communicable Burden',
                mp: 'it accelerates the prevalence of preventable non-communicable diseases and premature morbidity.',
                explanation: 'sedentary urban routines, ultra-processed food environments, and pervasive screen exposure',
                impact: 'metabolic and cardiovascular conditions escalate, straining acute-care hospital capacity',
                solution: 're-engineering walkable neighborhoods, front-of-pack labeling, and targeted fiscal incentives'
            },
            {
                title: 'Neg 2 – Health Inequity & Misinfo',
                mp: 'it can compound household financial vulnerability and distort public health compliance.',
                explanation: 'escalating out-of-pocket medical costs alongside viral, unverified wellness claims',
                impact: 'low-income families defer care while scientifically sound interventions lose credibility',
                solution: 'expanding primary-care coverage, generic access, and evidence-based public communication'
            },
            {
                title: 'Neg 3 – Workforce Burnout & Shortages',
                mp: 'it places severe strain on clinical staff when demand surges without commensurate staffing.',
                explanation: 'demographic aging, administrative overhead, and undercompensated shift work',
                impact: 'diagnostic delays and medical errors rise, further accelerating attrition',
                solution: 'automating routine charting, expanding training pipelines, and capping unsafe shift lengths'
            },
            {
                title: 'Neg 4 – Commercialized Extremes',
                mp: 'it can push individuals toward unsustainable body standards and unregulated supplements.',
                explanation: 'algorithmic fitness aesthetics and aggressive direct-to-consumer marketing',
                impact: 'eating disorders, liver injury, and financial waste become more common',
                solution: 'strengthening advertising standards and integrating nutrition literacy into schools'
            }
        ]
    },
    environment: {
        label: 'Environment',
        mp1: [
            {
                title: 'Pos 1 – Decarbonization & Efficiency',
                mp: 'it accelerates industrial decarbonization while decoupling economic output from emissions intensity.',
                cause: 'falling renewable generation costs, utility-scale storage, and grid modernization',
                effect: 'ambient air quality improves and import-dependent economies gain energy security'
            },
            {
                title: 'Pos 2 – Ecological & Climate Resilience',
                mp: 'it safeguards biodiversity and attenuates climate-related damage to settlements.',
                cause: 'connected conservation corridors, wetland restoration, and early-warning infrastructure',
                effect: 'ecosystem services stabilize and post-disaster recovery costs fall substantially'
            },
            {
                title: 'Pos 3 – Circular Resource Value',
                mp: 'it lowers raw-material extraction by keeping metals, polymers, and nutrients in productive loops.',
                cause: 'extended producer responsibility, modular design, and industrial symbiosis',
                effect: 'landfill pressure eases and supply chains become less exposed to commodity shocks'
            },
            {
                title: 'Pos 4 – Green Job Creation',
                mp: 'it stimulates skilled employment across retrofitting, clean manufacturing, and environmental engineering.',
                cause: 'long-term decarbonization mandates and public-private grid investments',
                effect: 'regions transition toward durable, export-competitive industries'
            }
        ],
        mp2: [
            {
                title: 'Neg 1 – Degradation & Tipping Points',
                mp: 'it inflicts irreversible ecological degradation and heightens exposure to compound climate extremes.',
                explanation: 'unabated greenhouse emissions, land-use conversion, and persistent plastic leakage',
                impact: 'agricultural yields fluctuate, fisheries contract, and climate migration intensifies',
                solution: 'pairing carbon pricing and enforceable pollution caps with climate-adapted infrastructure'
            },
            {
                title: 'Neg 2 – Transition Friction',
                mp: 'it can provoke acute distributional friction during rapid green restructuring.',
                explanation: 'front-loaded capital requirements and concentrated job losses in legacy supply chains',
                impact: 'energy affordability protests mount and political coalitions for climate action fray',
                solution: 'deploying targeted household rebates, just-transition funds, and phased compliance timelines'
            },
            {
                title: 'Neg 3 – Land-Use & Mining Trade-offs',
                mp: 'it can generate localized ecological and social conflicts during infrastructure expansion.',
                explanation: 'siting utility-scale arrays, transmission lines, and critical-mineral extraction',
                impact: 'habitat fragmentation and community opposition delay essential projects',
                solution: 'mandating cumulative impact assessments, benefit-sharing agreements, and brownfield priority'
            },
            {
                title: 'Neg 4 – Free-Rider & Leakage Risk',
                mp: 'it risks shifting emissions offshore if environmental rules are unevenly enforced.',
                explanation: 'asymmetric carbon costs and porous cross-border supply chain oversight',
                impact: 'global emissions fall less than projected while domestic producers lose competitiveness',
                solution: 'aligning border carbon adjustments, verifiable standards, and climate finance transfers'
            }
        ]
    }
};

// ==========================================
// 3. CORE FUNCTIONS
// ==========================================
window.onload = function () {
    startTimer();
    updateWordCount();

    if (promptArea) {
        promptArea.addEventListener('paste', handlePasteImage);
    }
    if (textArea) {
        textArea.addEventListener('input', updateWordCount);
        textArea.style.fontSize = currentFontSize + 'px';
    }
};

function switchTask(n) {
    if (textArea) userAnswers[`task${currentTask}`] = textArea.value;
    if (promptArea) userPrompts[`task${currentTask}`] = promptArea.innerHTML;

    currentTask = n;

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const btn = document.getElementById(`btn-task${n}`);
    if (btn) btn.classList.add('active');

    if (textArea) {
        textArea.value = userAnswers[`task${n}`] || '';
        textArea.style.fontSize = currentFontSize + 'px';
    }
    if (promptArea) {
        promptArea.innerHTML = userPrompts[`task${n}`] || '';
    }

    const part1Templates = document.getElementById('templates-part1');
    const part2Templates = document.getElementById('templates-part2');
    const vocabWrapperPart1 = document.getElementById('vocab-wrapper-part1');
    const mpWrapperPart2 = document.getElementById('mp-wrapper-part2');
    const vocabDisplay = document.getElementById('vocab-display');

    if (n === 1) {
        if (part1Templates) part1Templates.style.display = 'flex';
        if (part2Templates) part2Templates.style.display = 'none';
        if (vocabWrapperPart1) vocabWrapperPart1.style.display = 'block';
        if (mpWrapperPart2) mpWrapperPart2.style.display = 'none';
    } else {
        if (part1Templates) part1Templates.style.display = 'none';
        if (part2Templates) part2Templates.style.display = 'flex';
        if (vocabWrapperPart1) vocabWrapperPart1.style.display = 'none';
        if (mpWrapperPart2) mpWrapperPart2.style.display = 'block';
        selectPart2Topic(currentPart2Topic);
    }

    if (vocabDisplay) vocabDisplay.style.display = 'none';
    currentActiveVocabTab = null;
    document.querySelectorAll('#vocab-part1 .vocab-tab-btn').forEach(b => b.classList.remove('active'));

    updatePartBanner(n);
    updateWordCount();
}

function updatePartBanner(taskNum) {
    const labelH1 = document.querySelector('.part-label h1');
    const labelP = document.querySelector('.part-label p');

    if (taskNum === 1) {
        if (labelH1) labelH1.textContent = 'Part 1';
        if (labelP) labelP.textContent = 'You should spend about 20 minutes on this task. Write at least 150 words.';
    } else {
        if (labelH1) labelH1.textContent = 'Part 2';
        if (labelP) labelP.textContent = 'You should spend about 40 minutes on this task. Write at least 250 words.';
    }
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        secondsElapsed++;
        const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
        const secs = String(secondsElapsed % 60).padStart(2, '0');
        if (timerEl) timerEl.textContent = `${mins}:${secs}`;
    }, 1000);
}

function updateWordCount() {
    if (!textArea || !wordCountEl) return;
    const text = textArea.value.trim();
    const words = text ? text.split(/\s+/).filter(w => w.length > 0).length : 0;
    wordCountEl.textContent = words;
}

function applyTemplate(templateKey) {
    if (!templates[templateKey] || !textArea) return;
    if (textArea.value.trim().length > 0) {
        if (!confirm('Thao tác này sẽ ghi đè nội dung đang có. Bạn có chắc chắn muốn chèn Template?')) {
            return;
        }
    }
    textArea.value = templates[templateKey];
    updateWordCount();
}

function toggleVocab(type, evt) {
    const displayArea = document.getElementById('vocab-display');
    const buttons = document.querySelectorAll('#vocab-part1 .vocab-tab-btn');

    if (currentActiveVocabTab === type) {
        if (displayArea) displayArea.style.display = 'none';
        currentActiveVocabTab = null;
        buttons.forEach(btn => btn.classList.remove('active'));
        return;
    }

    if (displayArea) {
        displayArea.innerHTML = vocabData[type] || '';
        displayArea.style.display = 'block';
    }

    currentActiveVocabTab = type;
    buttons.forEach(btn => btn.classList.remove('active'));
    if (evt && evt.target) {
        evt.target.classList.add('active');
    }
}

function selectPart2Topic(topicKey, evt) {
    if (!topicMainPoints[topicKey]) return;
    currentPart2Topic = topicKey;

    document.querySelectorAll('.mp-topic-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.topic === topicKey);
    });
    if (evt && evt.target) {
        document.querySelectorAll('.mp-topic-btn').forEach(btn => btn.classList.remove('active'));
        evt.target.classList.add('active');
    }

    renderTopicAccordion(topicKey);
}

function renderTopicAccordion(topicKey) {
    const container = document.getElementById('mp-accordion-list');
    const wrapper = document.getElementById('mp-wrapper-part2');
    const data = topicMainPoints[topicKey];
    if (!container || !wrapper || !data) return;

    container.innerHTML = '';

    const createGroupLabel = (text) => {
        const lbl = document.createElement('div');
        lbl.className = 'mp-group-label';
        lbl.textContent = text;
        return lbl;
    };

    const buildCard = (item, type) => {
        const details = document.createElement('details');
        details.className = 'mp-details';

        const summary = document.createElement('summary');
        summary.className = 'mp-summary';
        summary.textContent = item.title;
        details.appendChild(summary);

        const body = document.createElement('div');
        body.className = 'mp-body';

        const rows = type === 'mp1'
            ? [
                ['MP1', item.mp],
                ['Cause', item.cause],
                ['Effect', item.effect]
              ]
            : [
                ['MP2', item.mp],
                ['Explanation', item.explanation],
                ['Impact', item.impact],
                ['Solution', item.solution]
              ];

        rows.forEach(([label, val]) => {
            const row = document.createElement('div');
            row.className = 'mp-row';
            const strong = document.createElement('strong');
            strong.textContent = `${label}: `;
            const span = document.createElement('span');
            span.textContent = val;
            row.append(strong, span);
            row.addEventListener('click', () => insertVocab(val));
            body.appendChild(row);
        });

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mp-insert-btn';
        btn.textContent = 'Chèn trọn khối vào bài viết';
        btn.addEventListener('click', () => {
            const blockText = type === 'mp1'
                ? `${item.mp} This can be largely attributed to ${item.cause}, which consequently leads to ${item.effect}.`
                : `${item.mp} In this sense, ${item.explanation}, resulting in ${item.impact}. However, this issue can be addressed by ${item.solution}, which may help reduce its negative effects.`;
            insertVocab(blockText);
        });

        body.appendChild(btn);
        details.appendChild(body);
        return details;
    };

    container.appendChild(createGroupLabel('4 Cụm Main Points Tích cực (Body 1)'));
    data.mp1.forEach(item => container.appendChild(buildCard(item, 'mp1')));

    container.appendChild(createGroupLabel('4 Cụm Main Points Tiêu cực (Body 2)'));
    data.mp2.forEach(item => container.appendChild(buildCard(item, 'mp2')));

    wrapper.style.display = 'block';
}

function insertVocab(text) {
    if (!textArea) return;

    const start = textArea.selectionStart ?? textArea.value.length;
    const end = textArea.selectionEnd ?? textArea.value.length;
    const currentText = textArea.value;

    textArea.value = currentText.substring(0, start) + text + currentText.substring(end);
    textArea.selectionStart = textArea.selectionEnd = start + text.length;
    textArea.focus();

    updateWordCount();
}

function changeFontSize(action) {
    if (action === 'increase') currentFontSize += 2;
    else if (action === 'decrease' && currentFontSize > 10) currentFontSize -= 2;
    else if (action === 'reset') currentFontSize = 14;

    if (textArea) textArea.style.fontSize = currentFontSize + 'px';
}

function clearCustomPrompt() {
    if (promptArea) {
        promptArea.innerHTML = '';
        userPrompts[`task${currentTask}`] = '';
    }
}

function resetTest() {
    if (confirm('Bạn có chắc chắn muốn reset toàn bộ bài làm và thời gian?')) {
        userAnswers.task1 = '';
        userAnswers.task2 = '';
        userPrompts.task1 = '';
        userPrompts.task2 = '';
        if (textArea) textArea.value = '';
        if (promptArea) promptArea.innerHTML = '';
        secondsElapsed = 0;
        updateWordCount();
    }
}

function reloadData() {
    location.reload();
}

function finishTest() {
    alert(`Bài làm đã được ghi nhận!\n- Part 1: ${userAnswers.task1 ? userAnswers.task1.split(/\s+/).length : 0} từ\n- Part 2: ${userAnswers.task2 ? userAnswers.task2.split(/\s+/).length : 0} từ`);
}

function handlePasteImage(e) {
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let item of items) {
        if (item.type.indexOf('image') !== -1) {
            const blob = item.getAsFile();
            const reader = new FileReader();
            reader.onload = function (event) {
                const img = document.createElement('img');
                img.src = event.target.result;
                img.style.maxWidth = '100%';
                img.style.marginTop = '10px';
                promptArea.appendChild(img);
            };
            reader.readAsDataURL(blob);
        }
    }
}
