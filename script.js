async function translateText() {

    let inputText = document.getElementById("inputText").value;
    let sourceLang = document.getElementById("sourceLang").value;
    let targetLang = document.getElementById("targetLang").value;
    let outputText = document.getElementById("outputText");

    if (inputText.trim() === "") {
        alert("Please enter text");
        return;
    }

    outputText.value = "Translating...";

    try {

        let url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${sourceLang}|${targetLang}`;

        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("API Error");
        }

        let data = await response.json();

        let translated = data.responseData.translatedText;

        outputText.value = translated;

    } catch (error) {

        console.log(error);
        outputText.value = "Error in translation";
    }
}


// COPY
function copyText() {

    let outputText = document.getElementById("outputText");

    outputText.select();
    navigator.clipboard.writeText(outputText.value);

    alert("Copied!");
}


// SPEAK
function speakText() {

    let text = document.getElementById("outputText").value;

    let speech = new SpeechSynthesisUtterance(text);

    window.speechSynthesis.speak(speech);
}