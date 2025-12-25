(function() {
    function isNormalTitle(title) {
        if (!title) return false;
        if (title.trim() === "基本信息：") return false;
        if (/^[^a-zA-Z0-9\u4e00-\u9fa5]/.test(title)) return false;
        return true;
    }

    function grabFromDoc(doc) {
        let questions = doc.querySelectorAll('.div_question, [id^="div"]');
        let blocks = [];
        questions.forEach((q) => {
            let titleEl = q.querySelector('.div_title_question') || q.querySelector('.topichtml') || q.querySelector('.q-title');
            if (!titleEl) return;
            let title = titleEl.innerText.trim();
            if (!isNormalTitle(title)) return;
            let md = `## 题目占位\n`;
            let options = q.querySelectorAll('li, .ui-radio, .ui-checkbox');
            let mySelection = "（未识别选择）";
            options.forEach((opt, idx) => {
                let letter = String.fromCharCode(65 + idx);
                let optText = opt.innerText.replace(/\s+/g, ' ').trim();
                let isChecked = false;
                let checker = opt.querySelector('a') || opt.querySelector('.jqradio') || opt.querySelector('.jqcheckbox');
                if (checker) {
                    let cls = checker.className;
                    if (cls.includes('checked') || cls.includes('on')) {
                        isChecked = true;
                        mySelection = `${letter}、${optText}`;
                    }
                }
                md += `- **${letter}**: ${optText}${isChecked ? " ✅ (你选了这项)" : ""}\n`;
            });
            md += `\n> **你的最终选择：【${mySelection}】**\n\n---\n`;
            blocks.push(md.replace('题目占位', `第${blocks.length + 1}题：${title}`));
        });
        return blocks;
    }

    let allBlocks = grabFromDoc(document);
    let frames = document.querySelectorAll('iframe');
    frames.forEach(f => {
        try {
            allBlocks = allBlocks.concat(grabFromDoc(f.contentDocument));
        } catch(e) {}
    });

    let result = '';
    allBlocks.forEach((block, idx) => {
        result += block.replace(/第\d+题：/, `第${idx + 1}题：`);
    });

    console.log(result);
})();