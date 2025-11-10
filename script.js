document.addEventListener('DOMContentLoaded', () => {
    const completeButtons = document.querySelectorAll('.complete-btn');
    const tabButtons = document.querySelectorAll('.tab-button');

    // 模擬任務完成功能
    completeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const questItem = e.target.closest('.quest-item');
            if (questItem) {
                questItem.classList.add('completed');
                alert('任務完成！獲得獎勵（此為靜態原型，獎勵數值未實際計算）');
            }
        });
    });

    // 模擬 Tab 切換功能 (靜態原型中僅展示 Daily)
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            // 靜態原型中，實際內容不切換，僅展示效果
            const tabName = e.target.getAttribute('data-tab');
            console.log(`切換到 ${tabName} 任務列表 (靜態原型)`);
        });
    });

    // 提示：此為靜態原型
    console.log("此為靜態網頁原型，僅展示視覺效果，無實際後端邏輯計算。");
});
