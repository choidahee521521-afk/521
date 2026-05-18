const kCultureData = {
    ko: {
        ui: {
            appTitle: "K-Culture Guide",
            appSubtitle: "한국 대학 생활 완벽 적응을 위한 가이드",
            askSituation: "어떤 상황이 궁금하신가요?",
            coreTips: "💡 핵심 팁",
            btnChecklist: "✓ 실수 방지 체크리스트",
            btnMessage: "💬 메시지 말투 추천 받기",
            checklistTitle: "실수 방지 체크리스트",
            checklistDesc: "준비되셨나요? 항목을 터치하여 체크하세요.",
            msgTitle: "추천 메시지 양식",
            msgDesc: "상황에 맞는 텍스트를 복사해서 카카오톡 등으로 전송하세요. 괄호 <strong>[ ]</strong> 안의 내용은 상황에 맞게 수정해주세요.",
            btnCopy: "복사",
            btnCopied: "복사됨!",
            btnGame: "🎮 예절 미니게임",
            btnChat: "💬 선배 챗봇 연습",
            gameTitle: "예절 미니게임",
            gameScore: "점수",
            gameNext: "다음 문제",
            gameFinish: "결과 보기",
            gameRestart: "다시 하기",
            chatTitle: "선배 챗봇 시뮬레이터",
            chatSelect: "어떤 상황을 연습해볼까요?",
            chatEnd: "대화가 종료되었습니다."
        },
        guides: [
            {
                id: "mt", icon: "🚌", title: "MT (Membership Training)",
                summary: "학기 초에 학과/동아리 사람들과 다 같이 1박 2일로 떠나는 친목 여행입니다.",
                background: "한국 대학생들은 학기가 시작될 때 선후배 및 동기들과 친해지기 위해 MT를 갑니다. 단체 게임(레크리에이션)과 바베큐 파티, 그리고 긴 술자리가 주된 일정입니다.",
                tips: [
                    "모두가 참여하는 분위기이므로, 빼기보다는 적극적으로 즐기는 모습을 보여주면 좋습니다.",
                    "단체 게임의 룰을 모르면 옆 사람에게 편하게 물어보세요.",
                    "술을 잘 못 마신다면, 물이나 음료수를 채워서 분위기만 맞추는 것도 좋은 방법입니다."
                ],
                checklistKey: "mt"
            },
            {
                id: "drinking", icon: "🍻", title: "술자리 예절",
                summary: "한국 특유의 주류 문화와 선배와의 술자리 기본 매너입니다.",
                background: "한국은 함께 술을 마시며 친밀감을 쌓는 문화가 발달해 있습니다. 특히 나이가 많거나 학번이 높은 '선배'와 마실 때는 지켜야 할 몇 가지 규칙이 있습니다.",
                tips: [
                    "누군가의 잔이 비어있다면, 술을 따라주는 것이 매너입니다.",
                    "'건배'할 때는 다 같이 잔을 부딪치며 분위기를 띄웁니다.",
                    "술을 강요받는다면 '제가 술을 잘 못 해서요, 마음만 받겠습니다'라고 정중히 거절해도 괜찮습니다."
                ],
                checklistKey: "drinking"
            },
            {
                id: "contact", icon: "📱", title: "선배에게 연락하기",
                summary: "카카오톡이나 문자로 선배에게 연락할 때의 예절입니다.",
                background: "한국은 위계질서가 있어서 자신보다 나이가 많거나 선배인 사람에게는 '존댓말'을 사용하고 깍듯하게 대하는 것이 기본입니다.",
                tips: [
                    "줄임말이나 유행어보다는 정중한 표준어를 사용하는 것이 안전합니다.",
                    "연락을 마칠 때는 '감사합니다, 좋은 하루 보내세요!'와 같은 인사로 마무리하세요."
                ],
                checklistKey: "contact", messagesKey: "contact"
            }
        ],
        checklists: {
            mt: [
                { id: "mt-1", text: "세면도구, 수건 챙기기 (숙소에 보통 없음)" },
                { id: "mt-2", text: "편한 옷과 여벌 옷 챙기기 (활동적인 게임을 많이 함)" },
                { id: "mt-3", text: "숙취해소제 챙기기 (술자리가 길어질 수 있음)" },
                { id: "mt-4", text: "집합 시간 10분 전까지 도착하기" }
            ],
            drinking: [
                { id: "dr-1", text: "선배가 술을 줄 때는 두 손으로 받기" },
                { id: "dr-2", text: "건배할 때 선배의 잔보다 내 잔을 살짝 아래로 부딪히기" },
                { id: "dr-3", text: "술을 마실 때는 고개를 살짝 돌려서 마시기" },
                { id: "dr-4", text: "자신의 주량을 명확히 밝히고 무리하지 않기" }
            ],
            contact: [
                { id: "ct-1", text: "너무 늦은 시간(밤 10시 이후) 연락 피하기" },
                { id: "ct-2", text: "첫 연락 시 자신의 소속과 이름 명확히 밝히기" },
                { id: "ct-3", text: "용건은 예의 바르게, 요점만 명확히 전달하기" }
            ]
        },
        messages: {
            contact: [
                { title: "처음 연락할 때", text: "안녕하세요 00선배님! 이번에 입학한 00학번 000입니다. 다름이 아니라 [용건] 때문에 연락드렸습니다." },
                { title: "질문할 때", text: "선배님 안녕하세요! 혹시 바쁘지 않으실 때 [주제]에 대해 여쭤봐도 괜찮으실까요?" },
                { title: "행사 불참 알릴 때", text: "선배님 안녕하세요, 000입니다. 죄송하게도 제가 [이유]로 인해 이번 [행사명]에 참석하기 어려울 것 같습니다. 다음 행사에는 꼭 참여하겠습니다!" }
            ]
        },
        games: [
            {
                question: "술자리에서 선배가 당신에게 처음으로 술을 따라줍니다. 어떻게 받아야 할까요?",
                options: [
                    { text: "한 손으로 가볍게 잔을 내밀어 받는다.", isCorrect: false, feedback: "한국에서는 윗사람에게 물건이나 술을 받을 때 '두 손'을 사용하는 것이 기본 예절입니다." },
                    { text: "두 손으로 잔을 공손히 받는다.", isCorrect: true, feedback: "정답! 두 손으로 공손하게 받는 것이 가장 좋은 예절입니다." },
                    { text: "받지 않고 내 잔을 내가 직접 채운다.", isCorrect: false, feedback: "선배가 따라주는 첫 잔은 일단 예의상 받는 것이 좋습니다. 원치 않는다면 받은 후 입만 살짝 대거나 마시지 않아도 됩니다." }
                ]
            },
            {
                question: "모두 다 같이 '건배(짠)'를 할 때, 내 술잔의 위치는 어디가 좋을까요?",
                options: [
                    { text: "선배의 술잔보다 살짝 아래로 부딪힌다.", isCorrect: true, feedback: "정답! 선배의 잔보다 내 잔을 살짝 아래로 부딪히는 것이 존경의 의미를 담은 예의입니다." },
                    { text: "선배의 술잔과 정확히 같은 높이로 부딪힌다.", isCorrect: false, feedback: "동기나 친구 사이에서는 같게 하지만, 선배 앞에서는 살짝 낮추는 것이 좋습니다." },
                    { text: "가장 높게 들어올려 분위기를 띄운다.", isCorrect: false, feedback: "윗사람보다 잔을 높게 드는 것은 자칫 예의에 어긋나 보일 수 있습니다." }
                ]
            },
            {
                question: "밤 11시, 과제에 대해 물어볼 것이 생겼습니다. 선배에게 연락해도 될까요?",
                options: [
                    { text: "당장 급하니 바로 카톡을 보낸다.", isCorrect: false, feedback: "밤 10시 이후의 늦은 연락은 큰 실례가 될 수 있습니다." },
                    { text: "다음 날 아침이나 낮 시간까지 기다렸다가 보낸다.", isCorrect: true, feedback: "정답! 긴급한 상황이 아니라면 다음 날 오전 9시~오후 8시 사이에 연락하는 것이 좋습니다." },
                    { text: "카톡 대신 전화를 건다.", isCorrect: false, feedback: "늦은 시간에 예고 없는 전화는 더욱 피해야 합니다." }
                ]
            }
        ],
        chatbots: [
            {
                id: "chat_question",
                title: "📚 수업 질문하기",
                startMsg: "응, 00아 웬일이야?",
                flow: [
                    {
                        type: "choice",
                        options: [
                            { text: "선배! 나 과제 모르겠어 좀 알려줘.", nextId: "bad_reply" },
                            { text: "선배님 안녕하세요! 혹시 지금 바쁘신가요? 수업 과제 관련해서 여쭤볼 게 있어서 연락드렸습니다.", nextId: "good_reply" }
                        ]
                    },
                    {
                        id: "bad_reply", type: "bot", text: "어.. 지금은 좀 바쁜데. 글고 질문할 땐 기본 예의 좀 지켜주면 좋겠네😅", end: true
                    },
                    {
                        id: "good_reply", type: "bot", text: "응 안 바빠~ 어떤 거 궁금해? 편하게 물어봐!", nextId: "follow_up"
                    },
                    {
                        id: "follow_up", type: "choice", options: [
                            { text: "감사합니다! 다름이 아니라 3번 문제에서...", nextId: "success" }
                        ]
                    },
                    {
                        id: "success", type: "bot", text: "아 그거~ [설명]. 이해됐어? 파이팅해!👍", end: true
                    }
                ]
            },
            {
                id: "chat_absent",
                title: "🍺 회식 불참 알리기",
                startMsg: "이번 주 금요일 개강 파티 참석하지? 다들 오니까 꼭 와!",
                flow: [
                    {
                        type: "choice",
                        options: [
                            { text: "안 가요. 바빠서요.", nextId: "bad_reply" },
                            { text: "선배님 죄송하지만 이번 주 금요일에 급한 일정이 생겨서 참석이 어려울 것 같습니다ㅠㅠ 다음에는 꼭 참석하겠습니다!", nextId: "good_reply" }
                        ]
                    },
                    {
                        id: "bad_reply", type: "bot", text: "아.. 그래. 알았어.", end: true
                    },
                    {
                        id: "good_reply", type: "bot", text: "아고 아쉽네ㅠㅠ 알았어! 다음엔 꼭 같이 보자~ 일정 잘 소화하고!", end: true
                    }
                ]
            }
        ]
    },
    en: {
        ui: {
            appTitle: "K-Culture Guide",
            appSubtitle: "Your ultimate guide to Korean university life",
            askSituation: "Which situation do you need help with?",
            coreTips: "💡 Core Tips",
            btnChecklist: "✓ Mistake Prevention Checklist",
            btnMessage: "💬 Get Message Recommendations",
            checklistTitle: "Prevention Checklist",
            checklistDesc: "Ready? Tap the items to check them off.",
            msgTitle: "Recommended Messages",
            msgDesc: "Copy the text that fits your situation and send it via KakaoTalk. Edit the contents in the brackets <strong>[ ]</strong>.",
            btnCopy: "Copy",
            btnCopied: "Copied!",
            btnGame: "🎮 Etiquette Mini Game",
            btnChat: "💬 Chatbot Simulator",
            gameTitle: "Etiquette Mini Game",
            gameScore: "Score",
            gameNext: "Next Question",
            gameFinish: "See Results",
            gameRestart: "Play Again",
            chatTitle: "Senior Chat Simulator",
            chatSelect: "Which scenario to practice?",
            chatEnd: "Conversation ended."
        },
        guides: [
            {
                id: "mt", icon: "🚌", title: "MT (Membership Training)",
                summary: "A 1-night, 2-day bonding trip with your major/club at the beginning of the semester.",
                background: "Korean university students go on MTs to get close with seniors and peers. Group games (recreation), BBQ parties, and long drinking sessions are the main schedule.",
                tips: [
                    "It's an inclusive atmosphere, so it's good to show an active and enthusiastic attitude.",
                    "If you don't know the rules of a group game, feel free to ask the person next to you.",
                    "If you can't drink alcohol, filling your glass with water or soda to match the mood is a good alternative."
                ],
                checklistKey: "mt"
            },
            {
                id: "drinking", icon: "🍻", title: "Drinking Etiquette",
                summary: "Basic manners for Korean drinking culture and drinking with seniors.",
                background: "Korea has a developed culture of building intimacy through drinking. There are specific rules to follow, especially when drinking with older people or 'seniors'.",
                tips: [
                    "If someone's glass is empty, it is good manners to pour them a drink.",
                    "When saying 'Cheers' (Geonbae), everyone clinks their glasses to liven up the mood.",
                    "If pressured to drink, it's okay to politely decline by saying 'I can't drink well, but I appreciate the thought'."
                ],
                checklistKey: "drinking"
            },
            {
                id: "contact", icon: "📱", title: "Contacting Seniors",
                summary: "Etiquette for contacting seniors via KakaoTalk or text message.",
                background: "Korea has a hierarchical culture, so it is fundamental to use formal language (Jondaetmal) and treat older people or seniors with respect.",
                tips: [
                    "It is safer to use polite standard language rather than abbreviations or slang.",
                    "When finishing the conversation, end with a greeting like 'Thank you, have a good day!'"
                ],
                checklistKey: "contact", messagesKey: "contact"
            }
        ],
        checklists: {
            mt: [
                { id: "mt-1", text: "Bring toiletries and a towel (usually not provided)" },
                { id: "mt-2", text: "Bring comfortable and spare clothes (active games are common)" },
                { id: "mt-3", text: "Bring hangover relief drinks (drinking sessions can be long)" },
                { id: "mt-4", text: "Arrive 10 minutes before the gathering time" }
            ],
            drinking: [
                { id: "dr-1", text: "Receive a drink from a senior with both hands" },
                { id: "dr-2", text: "When clinking glasses, keep your glass slightly lower than the senior's" },
                { id: "dr-3", text: "Turn your head slightly to the side when taking a drink" },
                { id: "dr-4", text: "Clearly state your drinking capacity and don't overdo it" }
            ],
            contact: [
                { id: "ct-1", text: "Avoid contacting them too late (after 10 PM)" },
                { id: "ct-2", text: "Clearly state your affiliation and name in the first message" },
                { id: "ct-3", text: "Keep your message polite and to the point" }
            ]
        },
        messages: {
            contact: [
                { title: "First Contact", text: "Hello, [Senior's Name] sunbaenim! I am [Your Name], a freshman from the class of [Year]. I am contacting you because [Reason]." },
                { title: "Asking a Question", text: "Hello sunbaenim! If you are not too busy, would it be okay to ask you about [Topic]?" },
                { title: "Notifying Absence", text: "Hello sunbaenim, this is [Your Name]. I am sorry, but I won't be able to attend [Event Name] due to [Reason]. I will definitely participate next time!" }
            ]
        },
        games: [
            {
                question: "A senior pours you your first drink at a gathering. How should you receive it?",
                options: [
                    { text: "Receive it casually with one hand.", isCorrect: false, feedback: "In Korea, it is basic etiquette to use 'both hands' when receiving items or drinks from an older person." },
                    { text: "Politely receive it with both hands.", isCorrect: true, feedback: "Correct! Receiving it politely with both hands is the best etiquette." },
                    { text: "Refuse it and pour my own drink.", isCorrect: false, feedback: "It is polite to at least accept the first drink a senior pours. If you don't want to drink it, you can just pretend to take a sip later." }
                ]
            },
            {
                question: "When everyone says 'Cheers' (Geonbae) and clinks glasses, where should your glass be?",
                options: [
                    { text: "Slightly lower than the senior's glass.", isCorrect: true, feedback: "Correct! Clinking your glass slightly lower than the senior's shows respect." },
                    { text: "At exactly the same height as the senior's glass.", isCorrect: false, feedback: "This is fine with friends, but with seniors, it's better to lower it slightly." },
                    { text: "Lifted the highest to hype up the mood.", isCorrect: false, feedback: "Holding your glass higher than a senior's can be seen as disrespectful." }
                ]
            },
            {
                question: "It's 11 PM, and you have a question about an assignment. Should you text your senior?",
                options: [
                    { text: "Send a KakaoTalk right away because it's urgent.", isCorrect: false, feedback: "Contacting someone late (after 10 PM) is considered rude." },
                    { text: "Wait until the next morning or afternoon to send it.", isCorrect: true, feedback: "Correct! Unless it's an extreme emergency, it's best to contact them between 9 AM and 8 PM." },
                    { text: "Call them instead of texting.", isCorrect: false, feedback: "An unexpected call late at night should definitely be avoided." }
                ]
            }
        ],
        chatbots: [
            {
                id: "chat_question",
                title: "📚 Asking a Question",
                startMsg: "Yeah, what's up?",
                flow: [
                    {
                        type: "choice",
                        options: [
                            { text: "Senior! I don't get the assignment. Tell me.", nextId: "bad_reply" },
                            { text: "Hello sunbaenim! Are you busy right now? I wanted to ask you something about the class assignment.", nextId: "good_reply" }
                        ]
                    },
                    {
                        id: "bad_reply", type: "bot", text: "Uh... I'm a bit busy right now. Also, please keep basic manners when asking questions😅", end: true
                    },
                    {
                        id: "good_reply", type: "bot", text: "No, I'm not busy~ What are you curious about? Feel free to ask!", nextId: "follow_up"
                    },
                    {
                        id: "follow_up", type: "choice", options: [
                            { text: "Thank you! Actually, about question #3...", nextId: "success" }
                        ]
                    },
                    {
                        id: "success", type: "bot", text: "Ah, that one~ [Explanation]. Do you understand? Good luck!👍", end: true
                    }
                ]
            },
            {
                id: "chat_absent",
                title: "🍺 Notifying Absence",
                startMsg: "You're coming to the start-of-semester party this Friday, right? Everyone is coming, so make sure you do!",
                flow: [
                    {
                        type: "choice",
                        options: [
                            { text: "No. I'm busy.", nextId: "bad_reply" },
                            { text: "Sunbaenim, I'm so sorry, but an urgent schedule came up this Friday so it will be hard for me to attendㅠㅠ I will definitely participate next time!", nextId: "good_reply" }
                        ]
                    },
                    {
                        id: "bad_reply", type: "bot", text: "Ah.. alright. Got it.", end: true
                    },
                    {
                        id: "good_reply", type: "bot", text: "Oh, that's too badㅠㅠ Okay! Let's definitely meet next time~ Good luck with your schedule!", end: true
                    }
                ]
            }
        ]
    }
};
