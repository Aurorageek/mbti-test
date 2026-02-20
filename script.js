// MBTI测试问题数据
const questions = [
    {
        text: "在社交场合中，你更喜欢：",
        options: [
            { text: "A. 与许多人互动，享受热闹的氛围", score: "E" },
            { text: "B. 与少数亲密的朋友交流，享受安静的时光", score: "I" }
        ]
    },
    {
        text: "当你学习新事物时，你更倾向于：",
        options: [
            { text: "A. 注重具体的事实和细节", score: "S" },
            { text: "B. 关注整体概念和理论", score: "N" }
        ]
    },
    {
        text: "做决策时，你更依赖：",
        options: [
            { text: "A. 逻辑分析和客观事实", score: "T" },
            { text: "B. 个人价值观和情感因素", score: "F" }
        ]
    },
    {
        text: "对于生活，你更倾向于：",
        options: [
            { text: "A. 有计划、有组织", score: "J" },
            { text: "B. 灵活应变、随遇而安", score: "P" }
        ]
    },
    {
        text: "在团队合作中，你更擅长：",
        options: [
            { text: "A. 与他人交流、协调关系", score: "E" },
            { text: "B. 独立思考、专注完成任务", score: "I" }
        ]
    },
    {
        text: "你更关注：",
        options: [
            { text: "A. 当前的实际情况", score: "S" },
            { text: "B. 未来的可能性", score: "N" }
        ]
    },
    {
        text: "在解决问题时，你更重视：",
        options: [
            { text: "A. 效率和结果", score: "T" },
            { text: "B. 过程和人际关系", score: "F" }
        ]
    },
    {
        text: "对于规则和制度，你认为：",
        options: [
            { text: "A. 应该严格遵守", score: "J" },
            { text: "B. 可以灵活变通", score: "P" }
        ]
    },
    {
        text: "在空闲时间，你更喜欢：",
        options: [
            { text: "A. 参加社交活动", score: "E" },
            { text: "B. 独自或与少数人相处", score: "I" }
        ]
    },
    {
        text: "你更相信：",
        options: [
            { text: "A. 可观察到的事实", score: "S" },
            { text: "B. 直觉和洞察力", score: "N" }
        ]
    },
    {
        text: "在与人争论时，你更倾向于：",
        options: [
            { text: "A. 坚持自己的观点，据理力争", score: "T" },
            { text: "B. 考虑他人感受，寻求共识", score: "F" }
        ]
    },
    {
        text: "对于未来的计划，你：",
        options: [
            { text: "A. 喜欢详细规划", score: "J" },
            { text: "B. 喜欢随机应变", score: "P" }
        ]
    },
    {
        text: "你更倾向于：",
        options: [
            { text: "A. 表达自己的情感", score: "E" },
            { text: "B. 保持情感的隐私", score: "I" }
        ]
    },
    {
        text: "在学习中，你更擅长：",
        options: [
            { text: "A. 记忆具体信息", score: "S" },
            { text: "B. 理解抽象概念", score: "N" }
        ]
    },
    {
        text: "你更重视：",
        options: [
            { text: "A. 公正和公平", score: "T" },
            { text: "B. 同情和仁慈", score: "F" }
        ]
    },
    {
        text: "对于工作环境，你更喜欢：",
        options: [
            { text: "A. 结构化、有明确职责", score: "J" },
            { text: "B. 灵活、有自主性", score: "P" }
        ]
    },
    {
        text: "在社交中，你通常是：",
        options: [
            { text: "A. 主动发起对话的人", score: "E" },
            { text: "B. 等待他人主动的人", score: "I" }
        ]
    },
    {
        text: "你更关注：",
        options: [
            { text: "A. 事物的实用性", score: "S" },
            { text: "B. 事物的创新性", score: "N" }
        ]
    },
    {
        text: "在做决定时，你会：",
        options: [
            { text: "A. 理性分析，权衡利弊", score: "T" },
            { text: "B. 考虑对他人的影响", score: "F" }
        ]
    },
    {
        text: "对于时间管理，你：",
        options: [
            { text: "A. 喜欢提前安排", score: "J" },
            { text: "B. 喜欢临时决定", score: "P" }
        ]
    },
    {
        text: "你更倾向于：",
        options: [
            { text: "A. 外向、活跃", score: "E" },
            { text: "B. 内向、安静", score: "I" }
        ]
    },
    {
        text: "在解决问题时，你会：",
        options: [
            { text: "A. 从具体事例入手", score: "S" },
            { text: "B. 从整体框架考虑", score: "N" }
        ]
    },
    {
        text: "你更重视：",
        options: [
            { text: "A. 逻辑一致性", score: "T" },
            { text: "B. 和谐的人际关系", score: "F" }
        ]
    },
    {
        text: "对于意外情况，你通常：",
        options: [
            { text: "A. 感到不安，希望尽快恢复秩序", score: "J" },
            { text: "B. 灵活应对，视为新的机会", score: "P" }
        ]
    }
];

// 性格类型描述
const personalityDescriptions = {
    "ISTJ": "你是一个务实、有条理的人，重视传统和责任。你善于组织和管理，喜欢按照计划行事，对细节有敏锐的观察力。",
    "ISFJ": "你是一个温暖、有责任心的人，善于照顾他人。你重视和谐的人际关系，喜欢帮助他人，对自己的责任尽心尽力。",
    "INFJ": "你是一个有洞察力、理想主义的人，善于理解他人的情感。你有强烈的价值观，致力于实现自己的理想，对他人有深刻的理解。",
    "INTJ": "你是一个理性、有远见的人，善于分析和规划。你有强烈的逻辑思维能力，喜欢解决复杂的问题，对未来有清晰的规划。",
    "ISTP": "你是一个灵活、实际的人，善于解决实际问题。你喜欢探索和尝试新事物，对机械和技术有浓厚的兴趣，善于随机应变。",
    "ISFP": "你是一个敏感、温和的人，善于感受美和艺术。你重视个人价值观，喜欢表达自己的创造力，对他人的情感有敏锐的洞察力。",
    "INFP": "你是一个理想主义、富有创造力的人，善于表达自己的情感。你有强烈的个人价值观，致力于实现自己的理想，对他人有深刻的理解和同情。",
    "INTP": "你是一个理性、好奇的人，善于分析和思考。你对知识有强烈的渴望，喜欢探索复杂的理论问题，善于逻辑推理。",
    "ESTP": "你是一个活跃、实际的人，善于应对挑战。你喜欢冒险和尝试新事物，对刺激有强烈的渴望，善于随机应变。",
    "ESFP": "你是一个热情、友好的人，善于与人交往。你喜欢享受生活，善于表达自己的情感，对他人有强烈的吸引力。",
    "ENFP": "你是一个充满活力、富有创造力的人，善于表达自己的想法。你有强烈的好奇心，喜欢探索新的可能性，对他人有深刻的理解和同情。",
    "ENTP": "你是一个聪明、好奇的人，善于分析和辩论。你喜欢挑战传统观念，善于提出新的想法，对复杂的问题有浓厚的兴趣。",
    "ESTJ": "你是一个务实、有组织的人，善于管理和领导。你重视效率和结果，喜欢按照规则和制度行事，对自己的责任尽心尽力。",
    "ESFJ": "你是一个热情、有责任心的人，善于照顾他人。你重视和谐的人际关系，喜欢帮助他人，对传统和价值观有强烈的认同。",
    "ENFJ": "你是一个有领导力、富有同情心的人，善于理解他人的情感。你有强烈的价值观，致力于帮助他人成长，对团队有很强的凝聚力。",
    "ENTJ": "你是一个自信、有远见的人，善于领导和规划。你有强烈的逻辑思维能力，喜欢解决复杂的问题，对未来有清晰的规划和目标。"
};

// 全局变量
let currentQuestion = 0;
let answers = [];
let scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
};

// DOM元素
const questionNumberElement = document.getElementById('question-number');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.querySelector('.options');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const testSection = document.getElementById('test-section');
const resultSection = document.getElementById('result-section');
const personalityTypeElement = document.getElementById('personality-type');
const personalityDescriptionElement = document.getElementById('personality-description');
const eiScoreElement = document.getElementById('ei-score');
const snScoreElement = document.getElementById('sn-score');
const tfScoreElement = document.getElementById('tf-score');
const jpScoreElement = document.getElementById('jp-score');
const restartBtn = document.getElementById('restart-btn');

// 初始化测试
function initTest() {
    loadQuestion(currentQuestion);
    updateNavigationButtons();
}

// 加载问题
function loadQuestion(index) {
    const question = questions[index];
    questionNumberElement.textContent = `问题 ${index + 1}/${questions.length}`;
    questionTextElement.textContent = question.text;
    
    // 清空选项容器
    optionsContainer.innerHTML = '';
    
    // 添加选项
    question.options.forEach((option, i) => {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = option.text;
        button.dataset.score = option.score;
        
        // 如果已经回答过这个问题，显示选中状态
        if (answers[index]) {
            if (answers[index] === option.score) {
                button.classList.add('selected');
            }
        }
        
        button.addEventListener('click', () => {
            selectOption(button);
        });
        
        optionsContainer.appendChild(button);
    });
}

// 选择选项
function selectOption(button) {
    // 移除其他选项的选中状态
    document.querySelectorAll('.option').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // 添加当前选项的选中状态
    button.classList.add('selected');
    
    // 保存答案
    const score = button.dataset.score;
    answers[currentQuestion] = score;
    
    // 更新导航按钮状态
    updateNavigationButtons();
}

// 更新导航按钮状态
function updateNavigationButtons() {
    // 上一题按钮
    prevBtn.disabled = currentQuestion === 0;
    
    // 下一题和提交按钮
    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// 上一题
function goToPrevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion(currentQuestion);
        updateNavigationButtons();
    }
}

// 下一题
function goToNextQuestion() {
    if (currentQuestion < questions.length - 1 && answers[currentQuestion]) {
        currentQuestion++;
        loadQuestion(currentQuestion);
        updateNavigationButtons();
    }
}

// 计算测试结果
function calculateResult() {
    // 重置分数
    Object.keys(scores).forEach(key => {
        scores[key] = 0;
    });
    
    // 计算分数
    answers.forEach(answer => {
        scores[answer]++;
    });
    
    // 确定性格类型
    const personalityType = [
        scores.E > scores.I ? 'E' : 'I',
        scores.S > scores.N ? 'S' : 'N',
        scores.T > scores.F ? 'T' : 'F',
        scores.J > scores.P ? 'J' : 'P'
    ].join('');
    
    return personalityType;
}

// 显示测试结果
function showResult() {
    const personalityType = calculateResult();
    
    // 更新结果显示
    personalityTypeElement.textContent = `你的性格类型是：${personalityType}`;
    personalityDescriptionElement.textContent = personalityDescriptions[personalityType] || "你的性格类型很特别！";
    
    // 更新分数显示
    eiScoreElement.textContent = scores.E > scores.I ? 'E' : 'I';
    snScoreElement.textContent = scores.S > scores.N ? 'S' : 'N';
    tfScoreElement.textContent = scores.T > scores.F ? 'T' : 'F';
    jpScoreElement.textContent = scores.J > scores.P ? 'J' : 'P';
    
    // 更新进度条
    const eiProgress = (scores.E / (scores.E + scores.I) * 100).toFixed(0);
    const snProgress = (scores.S / (scores.S + scores.N) * 100).toFixed(0);
    const tfProgress = (scores.T / (scores.T + scores.F) * 100).toFixed(0);
    const jpProgress = (scores.J / (scores.J + scores.P) * 100).toFixed(0);
    
    document.querySelectorAll('.progress').forEach((bar, index) => {
        const progress = [eiProgress, snProgress, tfProgress, jpProgress][index];
        bar.style.width = `${progress}%`;
    });
    
    // 切换显示区域
    testSection.style.display = 'none';
    resultSection.style.display = 'block';
}

// 提交测试
function submitTest() {
    if (answers[currentQuestion]) {
        showResult();
    } else {
        alert('请回答当前问题');
    }
}

// 重新测试
function restartTest() {
    currentQuestion = 0;
    answers = [];
    scores = {
        E: 0, I: 0,
        S: 0, N: 0,
        T: 0, F: 0,
        J: 0, P: 0
    };
    
    // 切换显示区域
    resultSection.style.display = 'none';
    testSection.style.display = 'block';
    
    // 重新初始化测试
    initTest();
}

// 事件监听器
prevBtn.addEventListener('click', goToPrevQuestion);
nextBtn.addEventListener('click', goToNextQuestion);
submitBtn.addEventListener('click', submitTest);
restartBtn.addEventListener('click', restartTest);

// 初始化测试
initTest();