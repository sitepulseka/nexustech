
const ideaForm = document.getElementById("ideaForm");
const analyzeButton = document.getElementById("analyzeButton");
const resultSection = document.getElementById("resultSection");
const resultContent = document.getElementById("resultContent");

ideaForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const idea = document.getElementById("idea").value.trim();
    const audience = document.getElementById("audience").value.trim();
    const industry = document.getElementById("industry").value;
    const budget = document.getElementById("budget").value;

    if (idea.length < 20) {
        alert("Please describe your startup idea in at least 20 characters.");
        return;
    }

    const requestData = {
        idea,
        audience,
        industry,
        budget
    };

    analyzeButton.disabled = true;
    analyzeButton.textContent = "Analyzing your idea...";
    resultSection.hidden = false;
    resultContent.className = "result-content";
    resultContent.textContent = "Please wait while we analyze your startup idea...";

    try {
        const response = await fetch(
            `${window.NEXUSTECH_API.BASE_URL}/api/v1/startup/analyze`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "The analysis could not be completed.");
        }

        displayAnalysis(data);

    } catch (error) {
        resultContent.className = "result-content result-error";
        resultContent.textContent =
            error.message || "Something went wrong. Please try again.";
    } finally {
        analyzeButton.disabled = false;
        analyzeButton.innerHTML = 'Analyze My Idea <span>→</span>';
    }
});

function displayAnalysis(data) {
    resultContent.className = "result-content";
    resultContent.replaceChildren();

    const analysis = data.analysis;

    if (typeof analysis === "string") {
        const paragraph = document.createElement("p");
        paragraph.textContent = analysis;
        resultContent.appendChild(paragraph);
        return;
    }

    if (analysis && typeof analysis === "object") {
        Object.entries(analysis).forEach(([heading, value]) => {
            const sectionHeading = document.createElement("h3");
            sectionHeading.textContent = heading.replace(/_/g, " ");
            resultContent.appendChild(sectionHeading);

            const paragraph = document.createElement("p");
            paragraph.textContent = Array.isArray(value)
                ? value.join("\n")
                : typeof value === "object" && value !== null
                    ? JSON.stringify(value, null, 2)
                    : String(value);

            resultContent.appendChild(paragraph);
        });
        return;
    }

    resultContent.textContent = "The server returned an unexpected response.";
}
