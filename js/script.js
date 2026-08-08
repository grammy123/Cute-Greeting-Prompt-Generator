"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("prompt-form");
    const generatorModeInput = document.getElementById("generator-mode");

    const singleTab = document.getElementById("single-tab");
    const bundleTab = document.getElementById("bundle-tab");
    const tabButtons = Array.from(document.querySelectorAll(".tab-button"));

    const singlePanel = document.getElementById("single-panel");
    const bundlePanel = document.getElementById("bundle-panel");

    const singleOutput = document.getElementById("single-output");
    const bundleOutput = document.getElementById("bundle-output");
    const generatedPrompt = document.getElementById("generated-prompt");
    const bundlePromptList = document.getElementById("bundle-prompt-list");

    const greetingSelect = document.getElementById("greeting");
    const customGreetingGroup = document.querySelector(".custom-greeting-group");
    const customGreetingInput = document.getElementById("custom-greeting");

    const generateButton = document.getElementById("generate-button");
    const surpriseButton = document.getElementById("surprise-button");
    const randomizeButton = document.getElementById("randomize-button");
    const copyButton = document.getElementById("copy-button");
    const clearButton = document.getElementById("clear-button");
    const generateAnotherButton = document.getElementById(
        "generate-another-button"
    );

    const copyMessage = document.getElementById("copy-message");
    const resultsSection = document.querySelector(".results");
    const lockButtons = Array.from(document.querySelectorAll(".lock-button"));

    const selectIds = [
        "character",
        "setting",
        "activity",
        "mood",
        "color-palette",
        "art-style",
        "greeting",
        "affirmation-theme"
    ];

    const optionCollections = {
        character: [
            ["hedgehog", "Hedgehog"],
            ["fox", "Fox"],
            ["duckling", "Duckling"],
            ["puppy", "Puppy"],
            ["squirrel", "Squirrel"],
            ["frog", "Frog"],
            ["penguin", "Penguin"],
            ["raccoon", "Raccoon"],
            ["lamb", "Lamb"],
            ["bee", "Bee"]
        ],

        setting: [
            ["enchanted woodland", "Enchanted woodland"],
            ["cozy flower cottage", "Cozy flower cottage"],
            ["sunlit meadow", "Sunlit meadow"],
            ["rainy flower garden", "Rainy flower garden"],
            ["starlit garden", "Starlit garden"]
        ],

        activity: [
            ["holding a bright flower", "Holding a bright flower"],
            ["sipping from a tiny teacup", "Sipping from a tiny teacup"],
            ["watering colorful flowers", "Watering colorful flowers"],
            ["reading a little book", "Reading a little book"],
            ["painting a cheerful sign", "Painting a cheerful sign"],
            ["carrying a basket of flowers", "Carrying a basket of flowers"],
            ["dancing in the sunshine", "Dancing in the sunshine"],
            ["resting beneath a flower umbrella", "Resting beneath a flower umbrella"],
            ["greeting the sunrise", "Greeting the sunrise"],
            ["watching butterflies", "Watching butterflies"],
            ["baking tiny treats", "Baking tiny treats"],
            ["jumping in sparkling rain puddles", "Jumping in sparkling rain puddles"]
        ],

        mood: [
            ["cozy and calm", "Cozy and calm"],
            ["excited and playful", "Excited and playful"],
            ["gentle and encouraging", "Gentle and encouraging"]
        ],

        "art-style": [
            ["polished cute 3D illustration", "Polished cute 3D illustration"],
            ["whimsical storybook illustration", "Whimsical storybook illustration"],
            ["soft plush illustration", "Soft plush illustration"],
            ["kawaii digital illustration", "Kawaii digital illustration"],
            ["detailed watercolor illustration", "Detailed watercolor illustration"],
            ["glossy clay illustration", "Glossy clay illustration"],
            ["cozy felt craft illustration", "Cozy felt craft illustration"],
            ["cheerful cartoon illustration", "Cheerful cartoon illustration"]
        ],

        "affirmation-theme": [
            ["confidence", "Confidence"],
            ["joy", "Joy"],
            ["self-love", "Self-love"],
            ["encouragement", "Encouragement"],
            ["calm", "Calm"],
            ["gratitude", "Gratitude"],
            ["hope", "Hope"],
            ["kindness", "Kindness"]
        ]
    };

    const affirmations = {
        confidence: [
            "I believe in the wonderful things I can do.",
            "I am capable, creative, and ready to shine.",
            "My confidence grows with every brave step.",
            "I trust myself to figure things out.",
            "I carry courage with me wherever I go.",
            "I am proud of how far I have come.",
            "My voice and ideas deserve to be heard.",
            "I can handle today with strength and grace.",
            "I am becoming more confident every day.",
            "I have everything I need to begin."
        ],

        joy: [
            "I welcome little moments of happiness today.",
            "Joy finds me in beautiful and unexpected ways.",
            "I give myself permission to smile and enjoy today.",
            "My heart is open to cheerful possibilities.",
            "I carry sunshine wherever I go.",
            "Today is full of reasons to smile.",
            "I choose thoughts that make my spirit feel lighter.",
            "Happiness grows when I notice the good around me.",
            "I am ready for a bright and beautiful day.",
            "My joy is worth celebrating."
        ],

        "self-love": [
            "I am worthy of love exactly as I am.",
            "I speak to myself with patience and kindness.",
            "I honor my needs and care for my heart.",
            "I am enough in every season of my life.",
            "I deserve the same kindness I give to others.",
            "I celebrate the wonderful person I am becoming.",
            "My uniqueness is something beautiful.",
            "I choose to be gentle with myself today.",
            "I accept myself with love and understanding.",
            "I am proud to be wonderfully me."
        ],

        encouragement: [
            "One small step can lead to something wonderful.",
            "I can begin again whenever I need to.",
            "Progress matters more than perfection.",
            "I am doing better than I think.",
            "Every effort I make is helping me grow.",
            "I can take today one gentle step at a time.",
            "Hard moments do not erase my progress.",
            "I am allowed to learn as I go.",
            "Something beautiful can grow from today's effort.",
            "I will keep going with courage and patience."
        ],

        calm: [
            "I breathe in peace and let tension drift away.",
            "I am safe to slow down and take my time.",
            "Peace begins with one gentle breath.",
            "I release what I cannot control.",
            "My mind can rest in this quiet moment.",
            "I choose a soft and peaceful pace today.",
            "Calm surrounds me like warm morning light.",
            "I give myself space to pause and reset.",
            "My breath brings me back to the present.",
            "I welcome ease into my day."
        ],

        gratitude: [
            "I notice and appreciate today's little blessings.",
            "There is beauty all around me.",
            "I am thankful for another chance to grow.",
            "Gratitude brings warmth to my heart.",
            "I celebrate the simple things that make life sweet.",
            "Today, I choose to notice what is going well.",
            "I am grateful for the strength that carries me.",
            "Every day holds something worth appreciating.",
            "I welcome today with a thankful heart.",
            "The good in my life deserves to be noticed."
        ],

        hope: [
            "Beautiful possibilities are waiting ahead.",
            "I trust that brighter moments are on their way.",
            "A new beginning can start today.",
            "Hope helps me take the next step.",
            "I believe something good can grow from this day.",
            "Even small lights can brighten the darkest moments.",
            "I am moving toward better days.",
            "Today holds fresh opportunities for me.",
            "I choose to believe in new possibilities.",
            "My story still has beautiful chapters ahead."
        ],

        kindness: [
            "My kindness can make today brighter.",
            "I choose words that bring warmth and comfort.",
            "Gentleness is a beautiful kind of strength.",
            "I can make a difference through small acts of care.",
            "I share kindness with myself and others.",
            "A caring heart makes the world more beautiful.",
            "I choose patience, compassion, and understanding.",
            "My smile may be the sunshine someone needs.",
            "Kindness grows each time I share it.",
            "I bring a little more goodness into the world."
        ]
    };

    const bundleDays = [
        "Happy Monday",
        "Happy Tuesday",
        "Happy Wednesday",
        "Happy Thursday",
        "Happy Friday",
        "Happy Saturday",
        "Happy Sunday"
    ];

    let currentMode = "single";
    let singlePromptText = "";
    let bundlePromptTexts = [];
    let recentAffirmations = [];
    let statusTimer;

    function appendOptions(selectId, options) {
        const select = document.getElementById(selectId);

        if (!select) {
            return;
        }

        const existingValues = new Set(
            Array.from(select.options).map((option) => option.value)
        );

        options.forEach(([value, label]) => {
            if (existingValues.has(value)) {
                return;
            }

            const option = document.createElement("option");
            option.value = value;
            option.textContent = label;
            select.appendChild(option);
            existingValues.add(value);
        });
    }

    Object.entries(optionCollections).forEach(([selectId, options]) => {
        appendOptions(selectId, options);
    });

    function randomItem(items) {
        if (!items.length) {
            return "";
        }

        return items[Math.floor(Math.random() * items.length)];
    }

    function shuffle(items) {
        const shuffled = [...items];

        for (let index = shuffled.length - 1; index > 0; index -= 1) {
            const randomIndex = Math.floor(Math.random() * (index + 1));

            [shuffled[index], shuffled[randomIndex]] = [
                shuffled[randomIndex],
                shuffled[index]
            ];
        }

        return shuffled;
    }

    function cleanText(text) {
        return String(text || "")
            .replace(/\s+/g, " ")
            .trim();
    }

    function getSelectOptions(selectId, excludedValues = []) {
        const select = document.getElementById(selectId);

        if (!select) {
            return [];
        }

        return Array.from(select.options)
            .map((option) => option.value)
            .filter(
                (value) =>
                    value &&
                    !excludedValues.includes(value)
            );
    }

    function getLockButton(controlId) {
        return document.querySelector(`[data-lock="${controlId}"]`);
    }

    function isLocked(controlId) {
        const button = getLockButton(controlId);

        return button?.getAttribute("aria-pressed") === "true";
    }

    function humanizeControlName(controlId) {
        return controlId
            .replace(/-/g, " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    }

    function setStatus(message, keepVisible = false) {
        window.clearTimeout(statusTimer);
        copyMessage.textContent = message;

        if (!keepVisible && message) {
            statusTimer = window.setTimeout(() => {
                copyMessage.textContent = "";
            }, 3500);
        }
    }

    function updateCustomGreeting() {
        const isCustom = greetingSelect.value === "custom";
        customGreetingGroup.hidden = !isCustom;

        if (!isCustom) {
            customGreetingInput.value = "";
        }
    }

    function selectRandomValue(selectId, respectLock = true) {
        if (respectLock && isLocked(selectId)) {
            return;
        }

        const excludedValues = selectId === "greeting" ? ["custom"] : [];
        const choices = getSelectOptions(selectId, excludedValues);
        const select = document.getElementById(selectId);

        if (!select || !choices.length) {
            return;
        }

        const differentChoices = choices.filter(
            (choice) => choice !== select.value
        );

        select.value = randomItem(
            differentChoices.length ? differentChoices : choices
        );

        select.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function randomizeChoices(showMessage = true) {
        selectIds.forEach((selectId) => {
            selectRandomValue(selectId, true);
        });

        updateCustomGreeting();

        if (showMessage) {
            setStatus("Your unlocked choices have been randomized.");
        }
    }

    function fillEmptyChoices() {
        const requiredSelectIds =
            currentMode === "bundle"
                ? selectIds.filter((selectId) => selectId !== "greeting")
                : selectIds;

        requiredSelectIds.forEach((selectId) => {
            const select = document.getElementById(selectId);

            if (select && !select.value) {
                selectRandomValue(selectId, false);
            }
        });

        updateCustomGreeting();
    }

    function getGreetingText() {
        if (greetingSelect.value === "custom") {
            return cleanText(customGreetingInput.value);
        }

        return cleanText(greetingSelect.value);
    }

    function pickAffirmation(theme, excludedAffirmations = []) {
        const themeAffirmations = affirmations[theme] || Object.values(affirmations).flat();

        let choices = themeAffirmations.filter(
            (affirmation) =>
                !excludedAffirmations.includes(affirmation) &&
                !recentAffirmations.includes(affirmation)
        );

        if (!choices.length) {
            choices = themeAffirmations.filter(
                (affirmation) => !excludedAffirmations.includes(affirmation)
            );
        }

        if (!choices.length) {
            choices = [...themeAffirmations];
        }

        const chosenAffirmation = randomItem(choices);

        if (chosenAffirmation) {
            recentAffirmations.push(chosenAffirmation);

            if (recentAffirmations.length > 24) {
                recentAffirmations = recentAffirmations.slice(-24);
            }
        }

        return chosenAffirmation;
    }

    function buildPrompt({
        character,
        setting,
        activity,
        mood,
        colorPalette,
        artStyle,
        greeting,
        affirmation,
        customDetails
    }) {
        const detailsSentence = customDetails
            ? ` Also include these custom details: ${customDetails}.`
            : "";

        return [
            `Create an original ${artStyle} featuring a ${mood} ${character} ${activity} in a ${setting}.`,
            `Use a ${colorPalette} color palette with bright, coordinated colors and polished details.`,
            "Place the character as the main focus in a cute, social-media-ready composition.",
            "Surround the scene with colorful flowers, tiny sparkles, a soft sunny glow, gentle shadows, and plenty of clean open space.",
            `Add large, clear, decorative typography that reads exactly: "${greeting}".`,
            `Add a smaller wholesome affirmation that reads exactly: "${affirmation}".`,
            "Make all words correctly spelled, easy to read, and naturally placed without covering the character.",
            `Give the finished artwork a cheerful, magical garden feeling.${detailsSentence}`
        ].join(" ");
    }

    function getCurrentSelections() {
        return {
            character: document.getElementById("character").value,
            setting: document.getElementById("setting").value,
            activity: document.getElementById("activity").value,
            mood: document.getElementById("mood").value,
            colorPalette: document.getElementById("color-palette").value,
            artStyle: document.getElementById("art-style").value,
            affirmationTheme: document.getElementById("affirmation-theme").value,
            customDetails: cleanText(
                document.getElementById("custom-details").value
            )
        };
    }

    function validateCustomGreeting() {
        if (
            currentMode === "single" &&
            greetingSelect.value === "custom" &&
            !cleanText(customGreetingInput.value)
        ) {
            setStatus("Please type your custom greeting.", true);
            customGreetingInput.focus();
            return false;
        }

        return true;
    }

    function showResults() {
        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function generateSinglePrompt() {
        const selections = getCurrentSelections();
        const greeting = getGreetingText();
        const affirmation = pickAffirmation(selections.affirmationTheme);

        singlePromptText = buildPrompt({
            ...selections,
            greeting,
            affirmation
        });

        generatedPrompt.value = singlePromptText;
        singleOutput.hidden = false;
        bundleOutput.hidden = true;

        setStatus("Your prompt is ready.");
        showResults();
    }

    function createVariedValues(selectId, count) {
        const select = document.getElementById(selectId);
        const selectedValue = select.value;

        if (isLocked(selectId)) {
            return Array(count).fill(selectedValue);
        }

        const allValues = getSelectOptions(selectId);
        const remainingValues = shuffle(
            allValues.filter((value) => value !== selectedValue)
        );

        const orderedValues = selectedValue
            ? [selectedValue, ...remainingValues]
            : remainingValues;

        const results = [];

        for (let index = 0; index < count; index += 1) {
            results.push(orderedValues[index % orderedValues.length]);
        }

        return results;
    }

    function displayBundlePrompts(prompts) {
        bundlePromptList.replaceChildren();

        prompts.forEach(({ greeting, prompt }) => {
            const promptCard = document.createElement("article");
            promptCard.className = "bundle-prompt-card";

            const heading = document.createElement("h4");
            heading.textContent = greeting;

            const paragraph = document.createElement("p");
            paragraph.textContent = prompt;

            const copyPromptButton = document.createElement("button");
            copyPromptButton.className =
                "bundle-copy-button secondary-button";
            copyPromptButton.type = "button";
            copyPromptButton.textContent = "Copy This Prompt";
            copyPromptButton.setAttribute(
                "aria-label",
                `Copy the ${greeting} prompt`
            );

            copyPromptButton.addEventListener("click", async () => {
                try {
                    await copyText(prompt);
                    copyPromptButton.textContent = "Copied!";
                    setStatus(`${greeting} prompt copied.`);

                    window.setTimeout(() => {
                        copyPromptButton.textContent = "Copy This Prompt";
                    }, 1800);
                } catch (error) {
                    setStatus(
                        "That prompt could not be copied. Please select and copy it manually.",
                        true
                    );
                }
            });

            promptCard.append(heading, paragraph, copyPromptButton);
            bundlePromptList.appendChild(promptCard);
        });
    }

    function generateBundlePrompts() {
        const selections = getCurrentSelections();
        const characters = createVariedValues(
            "character",
            bundleDays.length
        );
        const activities = createVariedValues(
            "activity",
            bundleDays.length
        );

        const usedAffirmations = [];
        const bundleResults = bundleDays.map((greeting, index) => {
            const affirmation = pickAffirmation(
                selections.affirmationTheme,
                usedAffirmations
            );

            usedAffirmations.push(affirmation);

            const prompt = buildPrompt({
                ...selections,
                character: characters[index],
                activity: activities[index],
                greeting,
                affirmation
            });

            return {
                greeting,
                prompt
            };
        });

        bundlePromptTexts = bundleResults.map(
            ({ greeting, prompt }) => `${greeting}\n${prompt}`
        );

        displayBundlePrompts(bundleResults);

        singleOutput.hidden = true;
        bundleOutput.hidden = false;

        setStatus("Your seven-day prompt bundle is ready.");
        showResults();
    }

    function generateCurrentMode() {
        fillEmptyChoices();

        if (!validateCustomGreeting()) {
            return;
        }

        if (currentMode === "bundle") {
            generateBundlePrompts();
        } else {
            generateSinglePrompt();
        }
    }

    function setMode(mode) {
        currentMode = mode === "bundle" ? "bundle" : "single";
        generatorModeInput.value = currentMode;

        const isSingle = currentMode === "single";

        singleTab.classList.toggle("active", isSingle);
        singleTab.setAttribute("aria-selected", String(isSingle));
        singleTab.setAttribute("tabindex", isSingle ? "0" : "-1");

        bundleTab.classList.toggle("active", !isSingle);
        bundleTab.setAttribute("aria-selected", String(!isSingle));
        bundleTab.setAttribute("tabindex", !isSingle ? "0" : "-1");

        singlePanel.classList.toggle("active", isSingle);
        singlePanel.hidden = !isSingle;

        bundlePanel.classList.toggle("active", !isSingle);
        bundlePanel.hidden = isSingle;

        singleOutput.hidden = !isSingle;
        bundleOutput.hidden = isSingle;

        setStatus("");
    }

    function toggleLock(button) {
        const controlId = button.dataset.lock;
        const control = document.getElementById(controlId);
        const currentlyLocked =
            button.getAttribute("aria-pressed") === "true";
        const willBeLocked = !currentlyLocked;

        if (willBeLocked && control) {
            const controlValue = cleanText(control.value);

            if (!controlValue) {
                if (control.tagName === "SELECT") {
                    selectRandomValue(controlId, false);
                } else {
                    setStatus(
                        `Add something to ${humanizeControlName(controlId)} before locking it.`,
                        true
                    );
                    control.focus();
                    return;
                }
            }

            if (
                controlId === "greeting" &&
                control.value === "custom" &&
                !cleanText(customGreetingInput.value)
            ) {
                setStatus(
                    "Type your custom greeting before locking it.",
                    true
                );
                customGreetingInput.focus();
                return;
            }
        }

        button.setAttribute("aria-pressed", String(willBeLocked));
        button.textContent = willBeLocked ? "🔒" : "🔓";
        button.setAttribute(
            "aria-label",
            `${willBeLocked ? "Unlock" : "Lock"} ${humanizeControlName(controlId)}`
        );
        button.title = `${willBeLocked ? "Unlock" : "Lock"} ${humanizeControlName(controlId)}`;

        setStatus(
            `${humanizeControlName(controlId)} ${
                willBeLocked ? "locked" : "unlocked"
            }.`
        );
    }

    function getCurrentCopyText() {
        if (currentMode === "bundle") {
            return bundlePromptTexts.join("\n\n--------------------\n\n");
        }

        return singlePromptText || generatedPrompt.value.trim();
    }

    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const temporaryTextArea = document.createElement("textarea");
        temporaryTextArea.value = text;
        temporaryTextArea.setAttribute("readonly", "");
        temporaryTextArea.style.position = "fixed";
        temporaryTextArea.style.opacity = "0";

        document.body.appendChild(temporaryTextArea);
        temporaryTextArea.select();
        document.execCommand("copy");
        temporaryTextArea.remove();
    }

    async function copyCurrentResult() {
        const text = getCurrentCopyText();

        if (!text) {
            setStatus("Generate a prompt before copying.", true);
            return;
        }

        try {
            await copyText(text);
            setStatus(
                currentMode === "bundle"
                    ? "The full bundle was copied."
                    : "Your prompt was copied."
            );
        } catch (error) {
            setStatus(
                "The prompt could not be copied. Please select it and copy it manually.",
                true
            );
        }
    }

    function resetLockButtons() {
        lockButtons.forEach((button) => {
            const controlName = humanizeControlName(button.dataset.lock);

            button.setAttribute("aria-pressed", "false");
            button.setAttribute("aria-label", `Lock ${controlName}`);
            button.title = `Lock ${controlName}`;
            button.textContent = "🔓";
        });
    }

    function resetBundlePlaceholder() {
        bundlePromptList.replaceChildren();

        const placeholder = document.createElement("p");
        placeholder.textContent =
            "Your coordinated prompts will appear here.";

        bundlePromptList.appendChild(placeholder);
    }

    function clearGenerator() {
        const savedMode = currentMode;

        form.reset();
        resetLockButtons();
        updateCustomGreeting();

        singlePromptText = "";
        bundlePromptTexts = [];
        generatedPrompt.value = "";

        resetBundlePlaceholder();
        setMode(savedMode);
        setStatus("The generator has been cleared.");
    }

    function generateAnother() {
        randomizeChoices(false);
        generateCurrentMode();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        generateCurrentMode();
    });

    greetingSelect.addEventListener("change", updateCustomGreeting);

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setMode(button.dataset.mode);
        });
    });

    document.querySelector(".mode-tabs").addEventListener(
        "keydown",
        (event) => {
            if (!["ArrowLeft", "ArrowRight"].includes(event.key)) {
                return;
            }

            event.preventDefault();

            const currentIndex = tabButtons.indexOf(document.activeElement);
            const direction = event.key === "ArrowRight" ? 1 : -1;
            const nextIndex =
                (currentIndex + direction + tabButtons.length) %
                tabButtons.length;

            tabButtons[nextIndex].focus();
            tabButtons[nextIndex].click();
        }
    );

    lockButtons.forEach((button) => {
        const controlName = humanizeControlName(button.dataset.lock);
        button.title = `Lock ${controlName}`;

        button.addEventListener("click", () => {
            toggleLock(button);
        });
    });

    randomizeButton.addEventListener("click", () => {
        randomizeChoices(true);
    });

    surpriseButton.addEventListener("click", () => {
        randomizeChoices(false);
        generateCurrentMode();
    });

    copyButton.addEventListener("click", copyCurrentResult);
    clearButton.addEventListener("click", clearGenerator);
    generateAnotherButton.addEventListener("click", generateAnother);
    generateButton.addEventListener("click", () => {});

    updateCustomGreeting();
    resetLockButtons();
    setMode("single");
});
