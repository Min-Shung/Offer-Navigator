async function sendData() {

    const loading =
        document.getElementById("loading");

    const result =
        document.getElementById("result");

    loading.classList.remove("hidden");

    result.classList.add("hidden");

    const data = {

        name:
            document.getElementById("name").value,

        age:
            document.getElementById("age").value,

        gender:
            document.getElementById("gender").value,

        resume:
            document.getElementById("resume").value,

        job_description:
            document.getElementById("job").value
    };

    try {

        const response = await fetch(
            "http://localhost:3000/analyze",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(data)
            }
        );

        const res = await response.json();

        loading.classList.add("hidden");

        result.classList.remove("hidden");

        document.getElementById(
            "matchScore"
        ).innerText =
            (res.match_score || 80) + "%";

        document.getElementById(
            "admissionRate"
        ).innerText =
            (res.admission_rate || 65) + "%";

        document.getElementById(
            "suggestion"
        ).innerText =
            res.suggestion ||
            "建議補強 Docker 與 AWS 技能";

    }
    catch (error) {

        loading.classList.add("hidden");

        alert("發生錯誤");
    }
}