const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let questionList = [];
let markdownResult = "# 采集题库列表\n\n";

function addToList(list, setId, index) {
    let question = document.querySelector("#fieldset" + setId);
    
    if (!question) {
        // 如果找不到 ID，可以尝试查找相似结构的元素，这里做跳过处理
        return; 
    }

    let questionInfo = { id: index };
    let topicElement = question.querySelector(".topichtml");
    
    // 1. 获取题目
    let qText = topicElement ? topicElement.textContent.trim() : "未找到题目内容";
    questionInfo.question = qText;
    
    // 构造 Markdown 题目部分
    markdownResult += `### ${index}. ${qText}\n`;

    // 2. 获取选项
    let labels = question.querySelectorAll(".label");
    if (labels.length > 0) {
        labels.forEach((e, i) => {
            let letter = alphabet[i];
            let optionText = e.textContent.trim();
            questionInfo[letter] = optionText;
            
            // 构造 Markdown 选项部分
            markdownResult += `- **${letter}**: ${optionText}\n`;
        });
        markdownResult += `\n---\n`;
        list.push(questionInfo);
    }
}

// 修改为从 1 循环到 100
// 修改数值可自定义抓取数量
for (let i = 1; i <= 100; i++) {
    addToList(questionList, i, i);
}

console.log("✅ 抓取完成！");
console.log("--- JSON 格式数据 ---");
console.log(JSON.stringify(questionList, null, 2));

console.log("\n--- Markdown 格式文本 (直接复制下方内容) ---");
console.log(markdownResult);