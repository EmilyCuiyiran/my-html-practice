window.onload = function() {
    console.log("页面加载完成！");
    alert("实训网页加载成功！");
    const testBtn = document.getElementById("testBtn");
    if (testBtn) {
        testBtn.addEventListener("click", function() {
            const userName = prompt("请输入你的姓名：");
            if (userName && userName.trim() !== "") {
                alert(`你好，${userName}！HTML网页上传实训测试成功！`);
                document.querySelector("h1").style.color = "#e74c3c";
            } else {
                alert("姓名不能为空，请重新输入！");
            }
        });
    }
    window.addEventListener("scroll", function() {
        const scrollTop = window.scrollY;
        if (scrollTop > 50) {
            document.body.style.backgroundColor = "#e8f4f8";
        } else {
            document.body.style.backgroundColor = "#f0f2f5";
        }
    });
};