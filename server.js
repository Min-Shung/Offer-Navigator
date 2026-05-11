const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

app.post("/analyze", (req, res) => {

    console.log("收到資料：");

    console.log(req.body);

    const resume =
        req.body.resume.toLowerCase();

    const job =
        req.body.job_description.toLowerCase();

    const resumeWords =
        resume.split(/\s+/);

    const jobWords =
        job.split(/\s+/);

    let matchCount = 0;

    for (let word of resumeWords) {

        if (jobWords.includes(word)) {

            matchCount++;
        }
    }

    let matchScore = 0;

    if (jobWords.length > 0) {

        matchScore = Math.floor(
            (matchCount / jobWords.length) * 100
        );
    }

    const admissionRate =
        Math.min(matchScore + 10, 100);

    let suggestion = "";

    if (matchScore >= 70) {

        suggestion =
            "你的技能與職缺高度匹配";
    }
    else if (matchScore >= 40) {

        suggestion =
            "建議補強部分技能";
    }
    else {

        suggestion =
            "目前匹配度偏低，建議增加相關技能";
    }

    res.json({

        match_score: matchScore,

        admission_rate: admissionRate,

        suggestion: suggestion
    });
});

app.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );
});