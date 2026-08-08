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
    const savePromptButton = document.getElementById("save-prompt-button");
    const clearHistoryButton = document.getElementById(
        "clear-history-button"
    );
    const promptHistoryList = document.getElementById(
        "prompt-history-list"
    );
    const presetButtons = Array.from(
        document.querySelectorAll(".preset-button")
    );
    const singlePresetArea = document.getElementById(
        "single-preset-area"
    );
    const bundlePresetArea = document.getElementById(
        "bundle-preset-area"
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

    const savedControlIds = [
        ...selectIds,
        "custom-greeting",
        "custom-details"
    ];

    const savedSelectionsKey = "cuteGreetingGeneratorSelectionsV1";
    const savedHistoryKey = "cuteGreetingPromptHistoryV1";
    const maximumSavedPrompts = 25;

    const presetDefinitions = {
        "golden-good-morning": {
            mode: "single",
            character: "chick",
            setting: "sunflower field",
            activity: "greeting the sunrise",
            mood: "bright and cheerful",
            "color-palette": "sunny golden yellow and cream",
            "art-style": "glossy clay illustration",
            greeting: "Good Morning",
            "affirmation-theme": "energy"
        },
        "rainy-garden-joy": {
            mode: "single",
            character: "mouse",
            setting: "rainy flower garden",
            activity: "jumping in sparkling rain puddles",
            mood: "cute and joyful",
            "color-palette":
                "yellow purple pink green cream and warm brown",
            "art-style": "detailed watercolor illustration",
            greeting: "Have a Beautiful Day",
            "affirmation-theme": "joy"
        },
        "monday-motivation": {
            mode: "single",
            character: "lamb",
            setting: "sunlit meadow",
            activity: "dancing in the sunshine",
            mood: "bright and cheerful",
            "color-palette": "royal purple and cheerful pink",
            "art-style": "exaggerated chibi illustration",
            greeting: "Happy Monday",
            "affirmation-theme": "motivation"
        },
        "tuesday-confidence": {
            mode: "single",
            character: "baby dragon",
            setting: "cloud kingdom",
            activity: "waving hello",
            mood: "cute and joyful",
            "color-palette": "sapphire and silver",
            "art-style": "polished cute 3D illustration",
            greeting: "Happy Tuesday",
            "affirmation-theme": "confidence"
        },
        "wednesday-encouragement": {
            mode: "single",
            character: "hedgehog",
            setting: "whimsical library",
            activity: "reading a little book",
            mood: "gentle and encouraging",
            "color-palette": "lavender and mint",
            "art-style": "storybook gouache illustration",
            greeting: "Happy Wednesday",
            "affirmation-theme": "encouragement"
        },
        "thursday-gratitude": {
            mode: "single",
            character: "bunny",
            setting: "flower market",
            activity: "giving a flower bouquet",
            mood: "sweet and magical",
            "color-palette": "fresh green and flower colors",
            "art-style": "detailed watercolor illustration",
            greeting: "Happy Thursday",
            "affirmation-theme": "gratitude"
        },
        "friday-celebration": {
            mode: "single",
            character: "capybara",
            setting: "candy-colored village",
            activity: "celebrating a birthday",
            mood: "excited and playful",
            "color-palette": "candy pink and aqua",
            "art-style": "cheerful cartoon illustration",
            greeting: "Happy Friday",
            "affirmation-theme": "celebration"
        },
        "saturday-self-care": {
            mode: "single",
            character: "koala",
            setting: "cozy bedroom nook",
            activity: "taking a cozy nap",
            mood: "cozy and calm",
            "color-palette": "dusty rose and sage",
            "art-style": "soft plush illustration",
            greeting: "Happy Saturday",
            "affirmation-theme": "self-care"
        },
        "sunday-peace": {
            mode: "single",
            character: "deer",
            setting: "sunlit meadow",
            activity: "watching butterflies",
            mood: "gentle and encouraging",
            "color-palette": "lilac and pearl",
            "art-style": "fairytale illustration",
            greeting: "Happy Sunday",
            "affirmation-theme": "peace"
        },
        "cozy-good-evening": {
            mode: "single",
            character: "kitten",
            setting: "cozy flower cottage",
            activity: "sipping from a tiny teacup",
            mood: "cozy and calm",
            "color-palette": "mocha and cream",
            "art-style": "soft plush illustration",
            greeting: "Good Evening",
            "affirmation-theme": "calm"
        },
        "dreamy-good-night": {
            mode: "single",
            character: "bunny",
            setting: "cloud kingdom",
            activity: "sleeping on a fluffy cloud",
            mood: "sweet and magical",
            "color-palette": "midnight blue and starlight silver",
            "art-style": "dreamy pastel illustration",
            greeting: "Good Night",
            "affirmation-theme": "rest"
        },
        "hello-sunshine": {
            mode: "single",
            character: "bee",
            setting: "sunflower field",
            activity: "watering colorful flowers",
            mood: "bright and cheerful",
            "color-palette": "lemon yellow and sky blue",
            "art-style": "kawaii digital illustration",
            greeting: "Hello, Sunshine",
            "affirmation-theme": "positivity"
        },
        "magical-friendship": {
            mode: "single",
            character: "fairy",
            setting: "fairy village",
            activity: "sharing a warm hug",
            mood: "sweet and magical",
            "color-palette": "cotton candy pastels",
            "art-style": "fairytale illustration",
            greeting: "Have a Beautiful Day",
            "affirmation-theme": "friendship"
        },
        "brave-new-beginning": {
            mode: "single",
            character: "baby dragon",
            setting: "crystal cave",
            activity: "greeting the sunrise",
            mood: "gentle and encouraging",
            "color-palette": "sunset orange and violet",
            "art-style": "exaggerated chibi illustration",
            greeting: "You've Got This",
            "affirmation-theme": "bravery"
        },
        "rainbow-positivity": {
            mode: "single",
            character: "unicorn",
            setting: "pastel rainbow valley",
            activity: "waving hello",
            mood: "bright and cheerful",
            "color-palette": "bright rainbow",
            "art-style": "kawaii digital illustration",
            greeting: "Have a Beautiful Day",
            "affirmation-theme": "positivity"
        },
        "days-of-the-week-bundle": {
            mode: "bundle",
            character: "bunny",
            setting: "colorful flower garden",
            activity: "holding a bright flower",
            mood: "bright and cheerful",
            "color-palette": "bright rainbow",
            "art-style": "exaggerated chibi illustration",
            greeting: "Good Morning",
            "affirmation-theme": "positivity",
            characterPool: [
                "bunny", "lamb", "mouse", "hedgehog", "kitten", "bear", "bee"
            ],
            activityPool: [
                "holding a bright flower", "waving hello", "watering colorful flowers",
                "dancing in the sunshine", "making a flower crown",
                "giving a flower bouquet", "watching butterflies"
            ]
        },
        "magical-garden-week": {
            mode: "bundle",
            character: "mouse",
            setting: "magical garden",
            activity: "wearing a flower crown",
            mood: "sweet and magical",
            "color-palette": "yellow purple pink green cream and warm brown",
            "art-style": "whimsical storybook illustration",
            greeting: "Good Morning",
            "affirmation-theme": "joy",
            characterPool: [
                "mouse", "bunny", "fairy", "hedgehog", "bee", "butterfly", "ladybug"
            ],
            activityPool: [
                "wearing a flower crown", "watering colorful flowers", "tending fairy lights",
                "watching butterflies", "carrying a basket of flowers",
                "making a flower crown", "sipping from a tiny teacup"
            ]
        },
        "rainy-day-joy-week": {
            mode: "bundle",
            character: "frog",
            setting: "rainy flower garden",
            activity: "jumping in sparkling rain puddles",
            mood: "cute and joyful",
            "color-palette": "aqua and coral",
            "art-style": "glossy clay illustration",
            greeting: "Good Morning",
            "affirmation-theme": "joy",
            characterPool: [
                "frog", "duckling", "mouse", "otter", "snail", "turtle", "hedgehog"
            ],
            activityPool: [
                "jumping in sparkling rain puddles", "resting beneath a flower umbrella",
                "watering colorful flowers", "carrying a basket of flowers",
                "holding a bright flower", "waving hello", "making a flower crown"
            ]
        },
        "cozy-cottage-week": {
            mode: "bundle",
            character: "kitten",
            setting: "cozy flower cottage",
            activity: "sipping from a tiny teacup",
            mood: "cozy and calm",
            "color-palette": "mocha and cream",
            "art-style": "soft plush illustration",
            greeting: "Good Evening",
            "affirmation-theme": "calm",
            characterPool: [
                "kitten", "bunny", "bear", "mouse", "koala", "hedgehog", "hamster"
            ],
            activityPool: [
                "sipping from a tiny teacup", "reading a little book", "taking a cozy nap",
                "baking tiny treats", "sewing a tiny quilt", "wrapping a gift",
                "writing a thank-you note"
            ]
        },
        "dreamy-bedtime-week": {
            mode: "bundle",
            character: "bunny",
            setting: "cloud kingdom",
            activity: "sleeping on a fluffy cloud",
            mood: "sweet and magical",
            "color-palette": "midnight blue and starlight silver",
            "art-style": "dreamy pastel illustration",
            greeting: "Good Night",
            "affirmation-theme": "rest",
            characterPool: [
                "bunny", "bear", "kitten", "koala", "lamb", "panda", "sloth"
            ],
            activityPool: [
                "sleeping on a fluffy cloud", "taking a cozy nap", "reading a little book",
                "stargazing", "hugging a heart-shaped pillow", "sewing a tiny quilt",
                "sipping from a tiny teacup"
            ]
        },
        "sunny-meadow-week": {
            mode: "bundle",
            character: "lamb",
            setting: "sunlit meadow",
            activity: "dancing in the sunshine",
            mood: "bright and cheerful",
            "color-palette": "sunny golden yellow and cream",
            "art-style": "exaggerated chibi illustration",
            greeting: "Good Morning",
            "affirmation-theme": "energy",
            characterPool: [
                "lamb", "bunny", "bee", "butterfly", "deer", "chick", "llama"
            ],
            activityPool: [
                "dancing in the sunshine", "flying a kite", "watching butterflies",
                "making a flower crown", "singing to birds", "having a garden picnic",
                "waving hello"
            ]
        },
        "beach-sunrise-week": {
            mode: "bundle",
            character: "otter",
            setting: "beach at sunrise",
            activity: "gathering seashells",
            mood: "bright and cheerful",
            "color-palette": "ocean blue and seafoam",
            "art-style": "detailed watercolor illustration",
            greeting: "Good Morning",
            "affirmation-theme": "hope",
            characterPool: [
                "otter", "seal", "turtle", "duckling", "penguin", "capybara", "puppy"
            ],
            activityPool: [
                "gathering seashells", "flying a kite", "having a garden picnic",
                "waving hello", "dancing in the sunshine", "riding a bicycle",
                "holding a bright flower"
            ]
        },
        "enchanted-forest-week": {
            mode: "bundle",
            character: "fox",
            setting: "enchanted woodland",
            activity: "tending fairy lights",
            mood: "sweet and magical",
            "color-palette": "emerald and gold",
            "art-style": "fairytale illustration",
            greeting: "Good Morning",
            "affirmation-theme": "growth",
            characterPool: [
                "fox", "deer", "fairy", "baby dragon", "woodland sprite", "squirrel", "raccoon"
            ],
            activityPool: [
                "tending fairy lights", "stargazing", "making a flower crown",
                "reading a little book", "singing to birds", "planting tiny seeds",
                "waving hello"
            ]
        },
        "candy-village-celebration-week": {
            mode: "bundle",
            character: "capybara",
            setting: "candy-colored village",
            activity: "celebrating a birthday",
            mood: "excited and playful",
            "color-palette": "candy pink and aqua",
            "art-style": "cheerful cartoon illustration",
            greeting: "Good Morning",
            "affirmation-theme": "celebration",
            characterPool: [
                "capybara", "mouse", "bunny", "hamster", "piglet", "puppy", "bear"
            ],
            activityPool: [
                "celebrating a birthday", "decorating cupcakes", "baking tiny treats",
                "sipping from a tiny teacup", "wrapping a gift",
                "dancing in the sunshine", "holding a bright flower"
            ]
        },
        "autumn-pumpkin-week": {
            mode: "bundle",
            character: "hedgehog",
            setting: "autumn pumpkin patch",
            activity: "catching falling leaves",
            mood: "cozy and calm",
            "color-palette": "autumn amber and rust",
            "art-style": "storybook gouache illustration",
            greeting: "Good Morning",
            "affirmation-theme": "gratitude",
            characterPool: [
                "hedgehog", "fox", "squirrel", "raccoon", "deer", "bear", "chipmunk"
            ],
            activityPool: [
                "catching falling leaves", "picking apples", "carrying a basket of flowers",
                "planting tiny seeds", "having a garden picnic", "riding a bicycle",
                "wrapping a gift"
            ]
        },
        "winter-wonderland-week": {
            mode: "bundle",
            character: "penguin",
            setting: "snowy woodland",
            activity: "building a snow friend",
            mood: "cute and joyful",
            "color-palette": "winter white and icy blue",
            "art-style": "soft plush illustration",
            greeting: "Good Morning",
            "affirmation-theme": "kindness",
            characterPool: [
                "penguin", "seal", "bear", "fox", "bunny", "deer", "puppy"
            ],
            activityPool: [
                "building a snow friend", "roasting marshmallows", "wrapping a gift",
                "taking a cozy nap", "stargazing", "reading a little book", "waving hello"
            ]
        },
        "fairy-friendship-week": {
            mode: "bundle",
            character: "fairy",
            setting: "fairy village",
            activity: "sharing a warm hug",
            mood: "sweet and magical",
            "color-palette": "cotton candy pastels",
            "art-style": "fairytale illustration",
            greeting: "Good Morning",
            "affirmation-theme": "friendship",
            characterPool: [
                "fairy", "butterfly", "ladybug", "bee", "woodland sprite", "bunny", "unicorn"
            ],
            activityPool: [
                "sharing a warm hug", "making a flower crown", "tending fairy lights",
                "watching butterflies", "giving a flower bouquet",
                "watering colorful flowers", "planting tiny seeds"
            ]
        },
        "storybook-library-week": {
            mode: "bundle",
            character: "bear",
            setting: "whimsical library",
            activity: "reading a little book",
            mood: "gentle and encouraging",
            "color-palette": "royal purple and cheerful pink",
            "art-style": "children's book illustration",
            greeting: "Good Morning",
            "affirmation-theme": "encouragement",
            characterPool: [
                "bear", "hedgehog", "mouse", "bunny", "kitten", "fox", "panda"
            ],
            activityPool: [
                "reading a little book", "writing a thank-you note", "sewing a tiny quilt",
                "sipping from a tiny teacup", "taking a cozy nap",
                "painting a cheerful sign", "wrapping a gift"
            ]
        },
        "self-care-comfort-week": {
            mode: "bundle",
            character: "koala",
            setting: "cozy bedroom nook",
            activity: "taking a cozy nap",
            mood: "cozy and calm",
            "color-palette": "dusty rose and sage",
            "art-style": "needle-felted illustration",
            greeting: "Good Morning",
            "affirmation-theme": "self-care",
            characterPool: [
                "koala", "sloth", "panda", "kitten", "bunny", "bear", "lamb"
            ],
            activityPool: [
                "taking a cozy nap", "hugging a heart-shaped pillow",
                "sipping from a tiny teacup", "reading a little book", "stargazing",
                "sewing a tiny quilt", "sharing a warm hug"
            ]
        },
        "brave-dragon-adventure-week": {
            mode: "bundle",
            character: "baby dragon",
            setting: "crystal cave",
            activity: "greeting the sunrise",
            mood: "gentle and encouraging",
            "color-palette": "sunset orange and violet",
            "art-style": "exaggerated chibi illustration",
            greeting: "Good Morning",
            "affirmation-theme": "bravery",
            characterPool: [
                "baby dragon", "unicorn", "fairy", "fox", "deer", "bear", "puppy"
            ],
            activityPool: [
                "greeting the sunrise", "flying a kite", "riding a bicycle", "stargazing",
                "holding a bright flower", "waving hello", "playing a ukulele"
            ]
        }
    };

    const optionCollections = {
        character: [
            ["none", "None"],
            ["alpaca", "Alpaca"],
            ["baby dragon", "Baby dragon"],
            ["bear", "Bear"],
            ["bee", "Bee"],
            ["beaver", "Beaver"],
            ["bunny", "Bunny"],
            ["butterfly", "Butterfly"],
            ["capybara", "Capybara"],
            ["chick", "Chick"],
            ["chipmunk", "Chipmunk"],
            ["deer", "Deer"],
            ["duckling", "Duckling"],
            ["elephant", "Elephant"],
            ["fairy", "Fairy"],
            ["fox", "Fox"],
            ["frog", "Frog"],
            ["giraffe", "Giraffe"],
            ["hamster", "Hamster"],
            ["hedgehog", "Hedgehog"],
            ["kitten", "Kitten"],
            ["koala", "Koala"],
            ["ladybug", "Ladybug"],
            ["lamb", "Lamb"],
            ["llama", "Llama"],
            ["mouse", "Mouse"],
            ["otter", "Otter"],
            ["panda", "Panda"],
            ["penguin", "Penguin"],
            ["piglet", "Piglet"],
            ["puppy", "Puppy"],
            ["raccoon", "Raccoon"],
            ["red panda", "Red panda"],
            ["seal", "Seal"],
            ["sloth", "Sloth"],
            ["snail", "Snail"],
            ["squirrel", "Squirrel"],
            ["turtle", "Turtle"],
            ["unicorn", "Unicorn"],
            ["woodland sprite", "Woodland sprite"]
        ],

        setting: [
            ["none", "None"],
            ["autumn pumpkin patch", "Autumn pumpkin patch"],
            ["beach at sunrise", "Beach at sunrise"],
            ["butterfly conservatory", "Butterfly conservatory"],
            ["candy-colored village", "Candy-colored village"],
            ["cherry blossom park", "Cherry blossom park"],
            ["cloud kingdom", "Cloud kingdom"],
            ["colorful flower garden", "Colorful flower garden"],
            ["cozy bedroom nook", "Cozy bedroom nook"],
            ["cozy flower cottage", "Cozy flower cottage"],
            ["crystal cave", "Crystal cave"],
            ["daisy field", "Daisy field"],
            ["enchanted castle courtyard", "Enchanted castle courtyard"],
            ["enchanted woodland", "Enchanted woodland"],
            ["fairy village", "Fairy village"],
            ["firefly forest", "Firefly forest"],
            ["flower market", "Flower market"],
            ["forest tea party", "Forest tea party"],
            ["gingerbread village", "Gingerbread village"],
            ["lavender field", "Lavender field"],
            ["lily pond", "Lily pond"],
            ["magical garden", "Magical garden"],
            ["moonlit meadow", "Moonlit meadow"],
            ["mushroom village", "Mushroom village"],
            ["pastel rainbow valley", "Pastel rainbow valley"],
            ["picnic meadow", "Picnic meadow"],
            ["pumpkin cottage", "Pumpkin cottage"],
            ["rainy flower garden", "Rainy flower garden"],
            ["rose garden", "Rose garden"],
            ["snowy woodland", "Snowy woodland"],
            ["spring orchard", "Spring orchard"],
            ["starlit garden", "Starlit garden"],
            ["sunflower field", "Sunflower field"],
            ["sunlit meadow", "Sunlit meadow"],
            ["sunny outdoor scene", "Sunny outdoor scene"],
            ["tiny bakery", "Tiny bakery"],
            ["tulip farm", "Tulip farm"],
            ["waterfall garden", "Waterfall garden"],
            ["whimsical library", "Whimsical library"],
            ["winter cabin garden", "Winter cabin garden"]
        ],

        activity: [
            ["none", "None"],
            ["baking tiny treats", "Baking tiny treats"],
            ["blowing bubbles", "Blowing bubbles"],
            ["building a snow friend", "Building a snow friend"],
            ["carrying a basket of flowers", "Carrying a basket of flowers"],
            ["catching falling leaves", "Catching falling leaves"],
            ["celebrating a birthday", "Celebrating a birthday"],
            ["dancing in the sunshine", "Dancing in the sunshine"],
            ["decorating cupcakes", "Decorating cupcakes"],
            ["flying a kite", "Flying a kite"],
            ["gathering seashells", "Gathering seashells"],
            ["giving a flower bouquet", "Giving a flower bouquet"],
            ["greeting the sunrise", "Greeting the sunrise"],
            ["having a garden picnic", "Having a garden picnic"],
            ["holding a bright flower", "Holding a bright flower"],
            ["hugging a heart-shaped pillow", "Hugging a heart-shaped pillow"],
            ["jumping in sparkling rain puddles", "Jumping in sparkling rain puddles"],
            ["making a flower crown", "Making a flower crown"],
            ["painting a cheerful sign", "Painting a cheerful sign"],
            ["picking apples", "Picking apples"],
            ["planting tiny seeds", "Planting tiny seeds"],
            ["playing a ukulele", "Playing a ukulele"],
            ["reading a little book", "Reading a little book"],
            ["resting beneath a flower umbrella", "Resting beneath a flower umbrella"],
            ["riding a bicycle", "Riding a bicycle"],
            ["roasting marshmallows", "Roasting marshmallows"],
            ["sewing a tiny quilt", "Sewing a tiny quilt"],
            ["sharing a warm hug", "Sharing a warm hug"],
            ["singing to birds", "Singing to birds"],
            ["sipping from a tiny teacup", "Sipping from a tiny teacup"],
            ["sleeping on a fluffy cloud", "Sleeping on a fluffy cloud"],
            ["stargazing", "Stargazing"],
            ["taking a cozy nap", "Taking a cozy nap"],
            ["tending fairy lights", "Tending fairy lights"],
            ["watering colorful flowers", "Watering colorful flowers"],
            ["watching butterflies", "Watching butterflies"],
            ["waving hello", "Waving hello"],
            ["wearing a flower crown", "Wearing a flower crown"],
            ["wrapping a gift", "Wrapping a gift"],
            ["writing a thank-you note", "Writing a thank-you note"]
        ],

        mood: [
            ["cozy and calm", "Cozy and calm"],
            ["excited and playful", "Excited and playful"],
            ["gentle and encouraging", "Gentle and encouraging"]
        ],

        "color-palette": [
            ["none", "None"],
            ["aqua and coral", "Aqua and coral"],
            ["autumn amber and rust", "Autumn amber and rust"],
            ["baby blue and butter yellow", "Baby blue and butter yellow"],
            ["berry pink and plum", "Berry pink and plum"],
            ["black white and gold", "Black, white and gold"],
            ["blush pink and champagne", "Blush pink and champagne"],
            ["bright rainbow", "Bright rainbow"],
            ["candy pink and aqua", "Candy pink and aqua"],
            ["cherry red and cream", "Cherry red and cream"],
            ["coral peach and turquoise", "Coral, peach and turquoise"],
            ["cotton candy pastels", "Cotton candy pastels"],
            ["deep teal and copper", "Deep teal and copper"],
            ["dusty rose and sage", "Dusty rose and sage"],
            ["emerald and gold", "Emerald and gold"],
            ["fresh green and flower colors", "Fresh green and flower colors"],
            ["frosty blue and silver", "Frosty blue and silver"],
            ["golden hour orange and pink", "Golden-hour orange and pink"],
            ["lavender and mint", "Lavender and mint"],
            ["lemon yellow and sky blue", "Lemon yellow and sky blue"],
            ["lilac and pearl", "Lilac and pearl"],
            ["yellow purple pink green cream and warm brown", "Magical garden palette"],
            ["midnight blue and starlight silver", "Midnight blue and starlight silver"],
            ["mocha and cream", "Mocha and cream"],
            ["neon pink and electric blue", "Neon pink and electric blue"],
            ["ocean blue and seafoam", "Ocean blue and seafoam"],
            ["orange and hot pink", "Orange and hot pink"],
            ["peach and soft green", "Peach and soft green"],
            ["periwinkle and blush", "Periwinkle and blush"],
            ["primary brights", "Primary brights"],
            ["rainbow sherbet", "Rainbow sherbet"],
            ["rose gold and ivory", "Rose gold and ivory"],
            ["royal purple and cheerful pink", "Royal purple and cheerful pink"],
            ["sapphire and silver", "Sapphire and silver"],
            ["soft earth tones", "Soft earth tones"],
            ["spring pastels", "Spring pastels"],
            ["sunny golden yellow and cream", "Sunny golden yellow and cream"],
            ["sunset orange and violet", "Sunset orange and violet"],
            ["teal and sunny yellow", "Teal and sunny yellow"],
            ["winter white and icy blue", "Winter white and icy blue"]
        ],

        "art-style": [
            ["none", "None"],
            ["acrylic gouache illustration", "Acrylic gouache illustration"],
            ["airbrush illustration", "Airbrush illustration"],
            ["amigurumi crochet illustration", "Amigurumi crochet illustration"],
            ["anime-inspired illustration", "Anime-inspired illustration"],
            ["bold marker illustration", "Bold marker illustration"],
            ["cheerful cartoon illustration", "Cheerful cartoon illustration"],
            ["children's book illustration", "Children's book illustration"],
            ["claymation-style illustration", "Claymation-style illustration"],
            ["colored pencil illustration", "Colored pencil illustration"],
            ["cozy felt craft illustration", "Cozy felt craft illustration"],
            ["cut-paper collage illustration", "Cut-paper collage illustration"],
            ["detailed watercolor illustration", "Detailed watercolor illustration"],
            ["dreamy pastel illustration", "Dreamy pastel illustration"],
            ["embroidery illustration", "Embroidery illustration"],
            ["exaggerated chibi illustration", "Exaggerated chibi illustration"],
            ["fairytale illustration", "Fairytale illustration"],
            ["flat vector illustration", "Flat vector illustration"],
            ["folk art illustration", "Folk art illustration"],
            ["glossy clay illustration", "Glossy clay illustration"],
            ["hand-painted ceramic illustration", "Hand-painted ceramic illustration"],
            ["ink and watercolor illustration", "Ink and watercolor illustration"],
            ["kawaii digital illustration", "Kawaii digital illustration"],
            ["linocut illustration", "Linocut illustration"],
            ["miniature diorama illustration", "Miniature diorama illustration"],
            ["needle-felted illustration", "Needle-felted illustration"],
            ["oil pastel illustration", "Oil pastel illustration"],
            ["paper quilling illustration", "Paper quilling illustration"],
            ["pastel chalk illustration", "Pastel chalk illustration"],
            ["pixel art illustration", "Pixel art illustration"],
            ["polished cute 3D illustration", "Polished cute 3D illustration"],
            ["retro postcard illustration", "Retro postcard illustration"],
            ["soft airbrush illustration", "Soft airbrush illustration"],
            ["soft plush illustration", "Soft plush illustration"],
            ["sticker-style illustration", "Sticker-style illustration"],
            ["storybook gouache illustration", "Storybook gouache illustration"],
            ["stained-glass illustration", "Stained-glass illustration"],
            ["vintage greeting-card illustration", "Vintage greeting-card illustration"],
            ["whimsical storybook illustration", "Whimsical storybook illustration"],
            ["wool felt applique illustration", "Wool felt appliqué illustration"]
        ],

        "affirmation-theme": [
            ["none", "None"],
            ["abundance", "Abundance"],
            ["acceptance", "Acceptance"],
            ["balance", "Balance"],
            ["bravery", "Bravery"],
            ["calm", "Calm"],
            ["celebration", "Celebration"],
            ["change", "Change"],
            ["confidence", "Confidence"],
            ["creativity", "Creativity"],
            ["dreams", "Dreams"],
            ["encouragement", "Encouragement"],
            ["energy", "Energy"],
            ["faith", "Faith"],
            ["family", "Family"],
            ["focus", "Focus"],
            ["forgiveness", "Forgiveness"],
            ["friendship", "Friendship"],
            ["gratitude", "Gratitude"],
            ["growth", "Growth"],
            ["healing", "Healing"],
            ["hope", "Hope"],
            ["joy", "Joy"],
            ["kindness", "Kindness"],
            ["mindfulness", "Mindfulness"],
            ["motivation", "Motivation"],
            ["new-beginnings", "New beginnings"],
            ["patience", "Patience"],
            ["peace", "Peace"],
            ["positivity", "Positivity"],
            ["purpose", "Purpose"],
            ["resilience", "Resilience"],
            ["rest", "Rest"],
            ["self-belief", "Self-belief"],
            ["self-care", "Self-care"],
            ["self-love", "Self-love"],
            ["strength", "Strength"],
            ["success", "Success"],
            ["trust", "Trust"],
            ["worthiness", "Worthiness"]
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
        ],

        abundance: [
            "I welcome the abundance already growing around me.",
            "There is room in my life for more joy and goodness.",
            "I am open to beautiful opportunities and generous possibilities.",
            "I notice the many ways life supports me.",
            "Good things can flow toward me with ease."
        ],

        acceptance: [
            "I accept myself with patience and understanding.",
            "I can honor this moment without needing to change it.",
            "I make peace with where I am today.",
            "I release judgment and welcome compassion.",
            "I am allowed to be a work in progress."
        ],

        balance: [
            "I create space for both effort and rest.",
            "I can move through today at a steady, healthy pace.",
            "My priorities can exist in peaceful balance.",
            "I listen when my mind and body ask for care.",
            "I choose a rhythm that supports my well-being."
        ],

        bravery: [
            "I can be brave even when I feel uncertain.",
            "Courage grows each time I take one small step.",
            "I am stronger than the fear in front of me.",
            "My brave heart is ready for new possibilities.",
            "I choose courage over perfection."
        ],

        celebration: [
            "I celebrate every step of my progress.",
            "My wins deserve to be noticed and enjoyed.",
            "Today gives me something beautiful to celebrate.",
            "I am proud of the effort that brought me here.",
            "Joy grows when I honor how far I have come."
        ],

        change: [
            "I can welcome change one gentle step at a time.",
            "New seasons can bring unexpected blessings.",
            "I release the old and make space for what is next.",
            "I am capable of growing through change.",
            "Every transition can teach me something valuable."
        ],

        creativity: [
            "My imagination is full of wonderful possibilities.",
            "I give myself permission to create freely.",
            "My ideas are unique and worth exploring.",
            "Creativity flows when I follow my curiosity.",
            "I can turn small sparks into something beautiful."
        ],

        dreams: [
            "My dreams are worthy of time and attention.",
            "I move closer to my dreams with every small step.",
            "I allow myself to imagine a beautiful future.",
            "My vision can grow into something real.",
            "I believe in the possibilities calling me forward."
        ],

        energy: [
            "Fresh energy is available to me today.",
            "I direct my energy toward what matters most.",
            "My spirit feels awake, bright, and ready.",
            "I can protect my energy and use it wisely.",
            "Each breath renews my strength and focus."
        ],

        faith: [
            "I trust that I am being guided one step at a time.",
            "Faith carries me when the full path is not visible.",
            "I believe there is purpose in this season.",
            "I release fear and make room for faith.",
            "I am supported by hope greater than my uncertainty."
        ],

        family: [
            "Love strengthens the bonds that matter to me.",
            "I bring patience and warmth into my family connections.",
            "My family can grow through understanding and care.",
            "I am grateful for the love that feels like home.",
            "I help create peaceful and loving family moments."
        ],

        focus: [
            "I give my attention to one important step at a time.",
            "My mind can return gently to what matters.",
            "I release distractions and welcome clear direction.",
            "Small moments of focus create meaningful progress.",
            "I can finish what I begin with patience and care."
        ],

        forgiveness: [
            "I release what no longer deserves space in my heart.",
            "Forgiveness allows me to move forward more freely.",
            "I can choose peace without forgetting what I learned.",
            "I offer myself compassion for past mistakes.",
            "My heart becomes lighter as I let go."
        ],

        friendship: [
            "I welcome friendships built on kindness and trust.",
            "I am worthy of caring and supportive connections.",
            "My presence can make a friend feel seen and valued.",
            "True friendship grows through honesty and care.",
            "I appreciate the people who bring warmth to my life."
        ],

        growth: [
            "Every experience gives me room to grow.",
            "I am becoming wiser, stronger, and more grounded.",
            "Growth can happen quietly and still be powerful.",
            "I welcome lessons that help me become my best self.",
            "My progress is real even when it feels slow."
        ],

        healing: [
            "I give myself the time and gentleness healing requires.",
            "My heart is learning how to feel whole again.",
            "Healing can happen in small and meaningful moments.",
            "I honor my progress without rushing the process.",
            "Peace is slowly finding its way back to me."
        ],

        mindfulness: [
            "I return my attention to this present moment.",
            "I notice today with curiosity instead of judgment.",
            "One mindful breath can help me begin again.",
            "I allow this moment to be enough.",
            "I move through today with awareness and intention."
        ],

        motivation: [
            "I have a meaningful reason to keep moving forward.",
            "Action creates the momentum I need.",
            "I can begin before I feel completely ready.",
            "My next small step is worth taking.",
            "I turn intention into progress today."
        ],

        "new-beginnings": [
            "Today gives me permission to begin again.",
            "A fresh start can begin with one small choice.",
            "I welcome the possibilities of this new chapter.",
            "I release yesterday and step gently into today.",
            "New beginnings carry seeds of beautiful change."
        ],

        patience: [
            "I allow good things the time they need to grow.",
            "I can move slowly without falling behind.",
            "Patience helps me meet this moment with grace.",
            "I trust the progress I cannot see yet.",
            "I choose steady steps over rushed decisions."
        ],

        peace: [
            "Peace is welcome in my heart and surroundings.",
            "I choose calm thoughts and gentle responses.",
            "I can protect my peace without feeling guilty.",
            "Quiet moments restore something important in me.",
            "I release tension and make room for ease."
        ],

        positivity: [
            "I look for possibilities without ignoring my feelings.",
            "A hopeful thought can brighten my next step.",
            "I choose to notice what is working today.",
            "My outlook can be gentle, honest, and hopeful.",
            "I carry encouraging energy into this day."
        ],

        purpose: [
            "My life and choices hold meaningful purpose.",
            "I can follow what feels true and important to me.",
            "My gifts can make a positive difference.",
            "Purpose becomes clearer as I keep moving forward.",
            "I trust the meaning unfolding through my journey."
        ],

        resilience: [
            "I can bend without losing who I am.",
            "I have survived hard days and continued to grow.",
            "My strength returns each time I rise again.",
            "Setbacks cannot erase the progress I have made.",
            "I carry resilience in every part of my story."
        ],

        rest: [
            "Rest is a necessary and valuable part of my progress.",
            "I am allowed to pause without earning it first.",
            "My body and mind deserve gentle restoration.",
            "Slowing down helps me return with renewed energy.",
            "I release guilt and welcome peaceful rest."
        ],

        "self-belief": [
            "I believe in my ability to learn and grow.",
            "I trust the wisdom I have gained from experience.",
            "My belief in myself grows stronger every day.",
            "I can support myself with encouraging thoughts.",
            "I am capable of more than fear wants me to believe."
        ],

        "self-care": [
            "Caring for myself helps me show up with strength.",
            "My needs are important and worthy of attention.",
            "I choose one nourishing act of care today.",
            "I can set boundaries that protect my well-being.",
            "Self-care is a loving promise I make to myself."
        ],

        strength: [
            "My strength is steady even when it feels quiet.",
            "I carry more strength than this moment requires.",
            "Every challenge reveals another layer of my courage.",
            "I stand firmly in the power of who I am.",
            "My heart is strong, capable, and determined."
        ],

        success: [
            "I define success in a way that honors my values.",
            "My consistent effort is creating meaningful results.",
            "I am prepared to receive the success I work toward.",
            "Every completed step brings me closer to my goals.",
            "I celebrate progress as part of my success."
        ],

        trust: [
            "I trust myself to make thoughtful choices.",
            "I can move forward without knowing every answer.",
            "Trust grows when I listen to my inner wisdom.",
            "I believe the next step will become clear.",
            "I trust the timing of my own journey."
        ],

        worthiness: [
            "I am worthy of good things without proving myself.",
            "My worth is not measured by productivity or perfection.",
            "I deserve love, respect, rest, and opportunity.",
            "Nothing can take away my inherent value.",
            "I honor the worth that has always lived within me."
        ]
    };

    const affirmationExtras = {
        abundance: [
            "I am ready to receive more beauty, support, and opportunity.",
            "My grateful heart recognizes abundance in many forms."
        ],
        acceptance: [
            "I welcome every part of myself with gentle understanding.",
            "I can meet today exactly as it is with an open heart."
        ],
        balance: [
            "I make room for work, joy, connection, and quiet.",
            "A balanced day begins with one thoughtful choice."
        ],
        bravery: [
            "My courage is bigger than this uncertain moment.",
            "I honor my brave heart every time I try."
        ],
        celebration: [
            "I let happiness fill this well-earned moment.",
            "Every joyful milestone reminds me what is possible."
        ],
        change: [
            "I trust myself to adjust, learn, and move forward.",
            "Change can open doors I have not imagined yet."
        ],
        creativity: [
            "I welcome playful ideas without judging them too soon.",
            "My creative voice becomes clearer each time I use it."
        ],
        dreams: [
            "I give my dreams permission to become plans.",
            "The future I imagine is worth moving toward."
        ],
        energy: [
            "I welcome bright energy into my mind and body.",
            "I have enough energy for the next meaningful step."
        ],
        faith: [
            "I walk forward with faith even before I see the answer.",
            "My faith brings steadiness to every new day."
        ],
        family: [
            "I help my family feel supported through small acts of love.",
            "Understanding and kindness can strengthen our home."
        ],
        focus: [
            "I calmly complete the task that is in front of me.",
            "Clear attention turns small steps into real progress."
        ],
        forgiveness: [
            "I free myself from carrying yesterday into today.",
            "I choose healing, wisdom, and a lighter heart."
        ],
        friendship: [
            "I nurture friendships where kindness flows both ways.",
            "I bring honesty, laughter, and care to my connections."
        ],
        growth: [
            "I am proud of every lesson that helps me evolve.",
            "Each new day gives me another chance to grow."
        ],
        healing: [
            "I welcome moments of comfort as part of my healing.",
            "My healing journey deserves patience, hope, and care."
        ],
        mindfulness: [
            "I gently notice my breath, my body, and this moment.",
            "I can pause and return to the peace of right now."
        ],
        motivation: [
            "I create momentum by taking the first doable step.",
            "My goals are worth the effort I give them today."
        ],
        "new-beginnings": [
            "I step into this new beginning with hope and curiosity.",
            "Today can be the first page of something wonderful."
        ],
        patience: [
            "I give myself grace while the next chapter unfolds.",
            "Slow and steady progress is still beautiful progress."
        ],
        peace: [
            "I carry a quiet place of peace within me.",
            "Gentle choices help peace grow throughout my day."
        ],
        positivity: [
            "I welcome encouraging thoughts that support my next step.",
            "I can find one bright possibility in this moment."
        ],
        purpose: [
            "I use my time and gifts in ways that feel meaningful.",
            "Even my smallest loving actions can serve a purpose."
        ],
        resilience: [
            "I trust my ability to recover and begin again.",
            "Every time I continue, my resilience becomes stronger."
        ],
        rest: [
            "I welcome deep rest as a gift to my whole self.",
            "Quiet restoration prepares me for a brighter tomorrow."
        ],
        "self-belief": [
            "I stand behind my ideas, choices, and growing abilities.",
            "Believing in myself makes room for new possibilities."
        ],
        "self-care": [
            "I make space today for something that restores me.",
            "Listening to my needs is an act of wisdom and love."
        ],
        strength: [
            "I meet today with steady courage and inner strength.",
            "My strength shows in the way I keep choosing hope."
        ],
        success: [
            "I am building success through focused and faithful action.",
            "I welcome the results of my patience and preparation."
        ],
        trust: [
            "I trust myself to respond wisely to whatever comes next.",
            "Life can unfold beautifully without my controlling every detail."
        ],
        worthiness: [
            "I am worthy of being seen, supported, and celebrated.",
            "I receive kindness and opportunity with an open heart."
        ]
    };

    Object.entries(affirmationExtras).forEach(
        ([theme, extraAffirmations]) => {
            affirmations[theme].push(...extraAffirmations);
        }
    );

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
    let activeBundlePresetId = "";
    let singlePromptText = "";
    let bundlePromptTexts = [];
    let recentAffirmations = [];
    let savedPromptHistory = [];
    let statusTimer;

    const alphabetizedSelectIds = new Set([
        "character",
        "setting",
        "activity",
        "color-palette",
        "art-style",
        "affirmation-theme"
    ]);

    function sortSelectOptions(select) {
        const placeholder = Array.from(select.options).find(
            (option) => option.value === ""
        );

        const choices = Array.from(select.options).filter(
            (option) => option.value !== ""
        );

        choices.sort((firstOption, secondOption) => {
            if (firstOption.value === "none") {
                return -1;
            }

            if (secondOption.value === "none") {
                return 1;
            }

            return firstOption.textContent.trim().localeCompare(
                secondOption.textContent.trim(),
                undefined,
                { sensitivity: "base" }
            );
        });

        select.replaceChildren();

        if (placeholder) {
            placeholder.disabled = true;
            placeholder.hidden = true;
            select.appendChild(placeholder);
        }

        choices.forEach((option) => {
            select.appendChild(option);
        });
    }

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

        if (alphabetizedSelectIds.has(selectId)) {
            sortSelectOptions(document.getElementById(selectId));
        }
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

    function readSavedData(key, fallbackValue) {
        try {
            const savedValue = window.localStorage.getItem(key);

            return savedValue ? JSON.parse(savedValue) : fallbackValue;
        } catch (error) {
            return fallbackValue;
        }
    }

    function writeSavedData(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            return false;
        }
    }

    function saveGeneratorState() {
        const values = {};

        savedControlIds.forEach((controlId) => {
            const control = document.getElementById(controlId);

            if (control) {
                values[controlId] = control.value;
            }
        });

        const lockedControlIds = lockButtons
            .filter(
                (button) =>
                    button.getAttribute("aria-pressed") === "true"
            )
            .map((button) => button.dataset.lock);

        writeSavedData(savedSelectionsKey, {
            mode: currentMode,
            values,
            lockedControlIds,
            activeBundlePresetId
        });
    }

    function restoreGeneratorState() {
        const savedState = readSavedData(savedSelectionsKey, null);

        resetLockButtons();

        if (!savedState || typeof savedState !== "object") {
            setMode("single");
            updateCustomGreeting();
            return;
        }

        Object.entries(savedState.values || {}).forEach(
            ([controlId, savedValue]) => {
                const control = document.getElementById(controlId);

                if (!control || typeof savedValue !== "string") {
                    return;
                }

                if (control.tagName === "SELECT") {
                    const optionExists = Array.from(control.options).some(
                        (option) => option.value === savedValue
                    );

                    if (optionExists) {
                        control.value = savedValue;
                    }
                } else {
                    control.value = savedValue;
                }
            }
        );

        const lockedControlIds = Array.isArray(
            savedState.lockedControlIds
        )
            ? savedState.lockedControlIds
            : [];

        lockButtons.forEach((button) => {
            if (!lockedControlIds.includes(button.dataset.lock)) {
                return;
            }

            const controlName = humanizeControlName(button.dataset.lock);

            button.setAttribute("aria-pressed", "true");
            button.setAttribute("aria-label", `Unlock ${controlName}`);
            button.title = `Unlock ${controlName}`;
            button.textContent = "🔒";
        });

        const savedBundlePreset =
            typeof savedState.activeBundlePresetId === "string"
                ? savedState.activeBundlePresetId
                : "";

        activeBundlePresetId =
            presetDefinitions[savedBundlePreset]?.mode === "bundle"
                ? savedBundlePreset
                : "";

        setMode(savedState.mode);
        updateCustomGreeting();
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

    function applyPreset(presetId, presetLabel) {
        const preset = presetDefinitions[presetId];

        if (!preset) {
            return;
        }

        activeBundlePresetId =
            preset.mode === "bundle" ? presetId : "";

        setMode(preset.mode);

        Object.entries(preset).forEach(([controlId, value]) => {
            if (
                controlId === "mode" ||
                controlId === "characterPool" ||
                controlId === "activityPool" ||
                isLocked(controlId)
            ) {
                return;
            }

            const control = document.getElementById(controlId);

            if (!control) {
                return;
            }

            const optionExists = Array.from(control.options).some(
                (option) => option.value === value
            );

            if (!optionExists) {
                return;
            }

            control.value = value;
            control.dispatchEvent(
                new Event("change", { bubbles: true })
            );
        });

        updateCustomGreeting();
        saveGeneratorState();
        setStatus(`${presetLabel} preset applied.`);
    }

    function selectRandomValue(selectId, respectLock = true) {
        if (respectLock && isLocked(selectId)) {
            return;
        }

        const excludedValues = ["none"];

        if (selectId === "greeting") {
            excludedValues.push("custom");
        }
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

    function containsAny(text, keywords) {
        const normalizedText = String(text || "").toLowerCase();

        return keywords.some((keyword) =>
            normalizedText.includes(keyword)
        );
    }

    function getSettingPhrase(setting) {
        if (setting === "none") {
            return "";
        }

        if (containsAny(setting, ["beach"])) {
            return ` on a ${setting}`;
        }

        if (containsAny(setting, ["market", "farm"])) {
            return ` at a ${setting}`;
        }

        return ` in a ${setting}`;
    }

    function getLightingSentence(greeting, setting, activity) {
        const context = `${greeting} ${setting} ${activity}`;

        if (
            containsAny(context, [
                "good night",
                "moonlit",
                "starlit",
                "stargazing"
            ])
        ) {
            return "Illuminate the scene with soft moonlight, delicate starlight, and calm nighttime shadows.";
        }

        if (containsAny(greeting, ["good evening"])) {
            return "Use a warm twilight glow with soft lantern-like highlights and gentle evening shadows.";
        }

        if (
            containsAny(context, [
                "good morning",
                "sunrise",
                "greeting the sunrise"
            ])
        ) {
            return "Use fresh golden morning light, a soft sunrise glow, and gentle natural shadows.";
        }

        if (containsAny(greeting, ["good afternoon"])) {
            return "Use warm afternoon daylight with clear highlights and soft natural shadows.";
        }

        if (containsAny(setting, ["snowy", "winter"])) {
            return "Use crisp, softly diffused winter light with luminous highlights and gentle shadows.";
        }

        return "Use bright, flattering natural light with a soft glow and gentle shadows.";
    }

    function getSceneDetailsSentence(setting, activity) {
        const context = `${setting} ${activity}`;

        if (
            containsAny(context, [
                "beach",
                "seashell",
                "ocean"
            ])
        ) {
            return "Add gentle waves, seashell accents, a glowing sky, and breezy open space that supports the seaside setting.";
        }

        if (
            containsAny(context, [
                "autumn",
                "pumpkin",
                "falling leaves",
                "picking apples"
            ])
        ) {
            return "Add warm harvest details, softly falling leaves, seasonal textures, and inviting autumn accents.";
        }

        if (
            containsAny(context, [
                "snow",
                "winter"
            ])
        ) {
            return "Add soft snow, frosty textures, cozy seasonal accents, and a few delicate sparkles.";
        }

        if (
            containsAny(context, [
                "bakery",
                "candy",
                "gingerbread",
                "cupcake",
                "baking",
                "tiny treats"
            ])
        ) {
            return "Add playful treat-inspired details, charming decorations, polished textures, and cheerful little accents.";
        }

        if (containsAny(context, ["library", "book"])) {
            return "Add charming books, cozy reading details, warm textures, and small decorative accents that support the storybook setting.";
        }

        if (
            containsAny(context, [
                "bedroom",
                "cabin",
                "cottage",
                "teacup",
                "cozy nap",
                "quilt"
            ])
        ) {
            return "Add soft cozy textures, warm decorative details, gentle highlights, and an inviting sense of comfort.";
        }

        if (
            containsAny(context, [
                "crystal",
                "castle",
                "cloud kingdom",
                "fairy",
                "enchanted",
                "firefly",
                "mushroom",
                "rainbow valley"
            ])
        ) {
            return "Add luminous magical accents, tiny sparkles, imaginative details, and a polished sense of wonder.";
        }

        if (
            containsAny(context, [
                "flower",
                "garden",
                "meadow",
                "field",
                "orchard",
                "park",
                "conservatory",
                "pond",
                "tulip",
                "waterfall"
            ])
        ) {
            return "Surround the scene with setting-appropriate flowers, tiny sparkles, soft natural details, and plenty of clean open space.";
        }

        return "Add setting-appropriate decorative details, subtle sparkles, polished textures, and plenty of clean open space.";
    }

    function getMoodSentence(mood) {
        const moodDirections = {
            "cute and joyful":
                "Keep the expressions adorable and the overall energy joyful.",
            "bright and cheerful":
                "Keep the atmosphere upbeat, colorful, and cheerful.",
            "sweet and magical":
                "Give the scene a sweet sense of gentle magic and wonder.",
            "cozy and calm":
                "Make the scene feel peaceful, comforting, and softly cozy.",
            "excited and playful":
                "Use lively movement, playful details, and happy expressive energy.",
            "gentle and encouraging":
                "Create a warm, reassuring atmosphere with an uplifting emotional tone."
        };

        return (
            moodDirections[mood] ||
            `Keep the overall mood ${mood}, expressive, and inviting.`
        );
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
        const cleanedCustomDetails = cleanText(customDetails).replace(
            /[.!?]+$/,
            ""
        );
        const detailsSentence = cleanedCustomDetails
            ? `Also include these custom details: ${cleanedCustomDetails}.`
            : "";

        const hasCharacter = character !== "none";
        const hasActivity = activity !== "none";
        const hasColorPalette = colorPalette !== "none";
        const hasArtStyle = artStyle !== "none";

        const imageType = hasArtStyle ? artStyle : "image";
        const subject = hasCharacter
            ? `a ${mood} ${character}`
            : `a ${mood} greeting scene`;
        const activityPhrase = hasActivity
            ? hasCharacter
                ? ` ${activity}`
                : ` inspired by ${activity}`
            : "";
        const settingPhrase = getSettingPhrase(setting);
        const colorSentence = hasColorPalette
            ? `Use a ${colorPalette} color palette with bright, coordinated colors and polished details.`
            : "Use bright, coordinated colors and polished details.";
        const focusSentence = hasCharacter
            ? "Place the character as the main focus in a cute, social-media-ready composition with clean space for the text."
            : "Create a clear focal point in a cute, social-media-ready composition with clean space for the text.";
        const textPlacementSentence = hasCharacter
            ? "Make all words correctly spelled, easy to read, and naturally placed without covering the character."
            : "Make all words correctly spelled, easy to read, and naturally placed within the scene.";

        return [
            `Create an original ${imageType} featuring ${subject}${activityPhrase}${settingPhrase}.`,
            colorSentence,
            focusSentence,
            getSceneDetailsSentence(setting, activity),
            getLightingSentence(greeting, setting, activity),
            getMoodSentence(mood),
            `Add large, clear, decorative typography that reads exactly: "${greeting}".`,
            `Add a smaller wholesome affirmation that reads exactly: "${affirmation}".`,
            textPlacementSentence,
            `Give the finished artwork a cohesive, polished finish that feels ${mood} and ready for a coordinated greeting collection.`,
            detailsSentence
        ]
            .filter(Boolean)
            .join(" ");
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

        const allValues = getSelectOptions(selectId, ["none"]);
        const activePreset = presetDefinitions[activeBundlePresetId];
        const presetPoolName =
            selectId === "character"
                ? "characterPool"
                : selectId === "activity"
                  ? "activityPool"
                  : "";
        const presetPool = presetPoolName
            ? activePreset?.[presetPoolName]
            : null;
        const themedValues = Array.isArray(presetPool)
            ? presetPool.filter((value) => allValues.includes(value))
            : [];
        const availableValues = themedValues.length
            ? themedValues
            : allValues;
        const remainingValues = shuffle(
            availableValues.filter((value) => value !== selectedValue)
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

<<<<<<< HEAD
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
                    "That prompt could not be copied. Please copy it manually.",
                    true
                );
            }
=======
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
>>>>>>> 58521c75195de43175dc1a3edaf0de2f296205b2
        });

        promptCard.append(
            heading,
            paragraph,
            copyPromptButton
        );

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

        if (singlePresetArea) {
            singlePresetArea.hidden = !isSingle;
        }

        if (bundlePresetArea) {
            bundlePresetArea.hidden = isSingle;
        }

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

    function formatSavedDate(savedAt) {
        const date = new Date(savedAt);

        if (Number.isNaN(date.getTime())) {
            return "Saved prompt";
        }

        return new Intl.DateTimeFormat(undefined, {
            dateStyle: "medium",
            timeStyle: "short"
        }).format(date);
    }

    function createHistoryButton(label, className, action, historyId) {
        const button = document.createElement("button");

        button.className = className;
        button.type = "button";
        button.textContent = label;
        button.dataset.historyAction = action;
        button.dataset.historyId = historyId;

        return button;
    }

    function renderPromptHistory() {
        promptHistoryList.replaceChildren();

        if (!savedPromptHistory.length) {
            const emptyMessage = document.createElement("p");

            emptyMessage.className = "history-empty";
            emptyMessage.textContent = "No saved prompts yet.";
            promptHistoryList.appendChild(emptyMessage);
            return;
        }

        savedPromptHistory.forEach((savedPrompt) => {
            const card = document.createElement("article");
            card.className = "history-card";

            const cardHeading = document.createElement("div");
            cardHeading.className = "history-card-heading";

            const title = document.createElement("h3");
            title.textContent = savedPrompt.title;

            const savedTime = document.createElement("time");
            savedTime.dateTime = savedPrompt.savedAt;
            savedTime.textContent = formatSavedDate(savedPrompt.savedAt);

            const promptText = document.createElement("p");
            promptText.className = "history-card-text";
            promptText.textContent = savedPrompt.text;

            const actions = document.createElement("div");
            actions.className = "history-card-actions";

            const copySavedButton = createHistoryButton(
                "Copy",
                "secondary-button history-copy-button",
                "copy",
                savedPrompt.id
            );

            const deleteSavedButton = createHistoryButton(
                "Delete",
                "secondary-button history-delete-button",
                "delete",
                savedPrompt.id
            );

            cardHeading.append(title, savedTime);
            actions.append(copySavedButton, deleteSavedButton);
            card.append(cardHeading, promptText, actions);
            promptHistoryList.appendChild(card);
        });
    }

    function loadPromptHistory() {
        const savedItems = readSavedData(savedHistoryKey, []);

        savedPromptHistory = Array.isArray(savedItems)
            ? savedItems
                  .filter(
                      (item) =>
                          item &&
                          typeof item.id === "string" &&
                          typeof item.title === "string" &&
                          typeof item.text === "string" &&
                          typeof item.savedAt === "string"
                  )
                  .slice(0, maximumSavedPrompts)
            : [];

        renderPromptHistory();
    }

    function saveCurrentPrompt() {
        const text = getCurrentCopyText();

        if (!text) {
            setStatus("Generate a prompt before saving.", true);
            return;
        }

        const title =
            currentMode === "bundle"
                ? "Seven-Day Greeting Bundle"
                : getGreetingText() || "Single Greeting Prompt";

        const savedPrompt = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            mode: currentMode,
            title,
            text,
            savedAt: new Date().toISOString()
        };

        savedPromptHistory = [
            savedPrompt,
            ...savedPromptHistory.filter((item) => item.text !== text)
        ].slice(0, maximumSavedPrompts);

        if (!writeSavedData(savedHistoryKey, savedPromptHistory)) {
            setStatus(
                "This browser could not save the prompt. Please copy it instead.",
                true
            );
            return;
        }

        renderPromptHistory();
        setStatus("Prompt saved to your history.");
    }

    async function handleHistoryAction(event) {
        const button = event.target.closest("[data-history-action]");

        if (!button) {
            return;
        }

        const savedPrompt = savedPromptHistory.find(
            (item) => item.id === button.dataset.historyId
        );

        if (!savedPrompt) {
            return;
        }

        if (button.dataset.historyAction === "copy") {
            try {
                await copyText(savedPrompt.text);
                setStatus("Saved prompt copied.");
            } catch (error) {
                setStatus(
                    "That saved prompt could not be copied. Please copy it manually.",
                    true
                );
            }

            return;
        }

        if (button.dataset.historyAction === "delete") {
            savedPromptHistory = savedPromptHistory.filter(
                (item) => item.id !== savedPrompt.id
            );

            writeSavedData(savedHistoryKey, savedPromptHistory);
            renderPromptHistory();
            setStatus("Saved prompt deleted.");
        }
    }

    function clearPromptHistory() {
        if (!savedPromptHistory.length) {
            setStatus("Your prompt history is already empty.");
            return;
        }

        const shouldClear = window.confirm(
            "Clear all saved prompt history? This cannot be undone."
        );

        if (!shouldClear) {
            return;
        }

        savedPromptHistory = [];
        writeSavedData(savedHistoryKey, savedPromptHistory);
        renderPromptHistory();
        setStatus("Prompt history cleared.");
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
        activeBundlePresetId = "";

        resetBundlePlaceholder();
        setMode(savedMode);
        saveGeneratorState();
        setStatus("The generator has been cleared.");
    }

    function generateAnother() {
        randomizeChoices(false);
        generateCurrentMode();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        generateCurrentMode();
        saveGeneratorState();
    });

    form.addEventListener("change", saveGeneratorState);
    form.addEventListener("input", saveGeneratorState);

    greetingSelect.addEventListener("change", updateCustomGreeting);

    presetButtons.forEach((button) => {
        button.addEventListener("click", () => {
            applyPreset(
                button.dataset.preset,
                button.textContent.trim()
            );
        });
    });

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setMode(button.dataset.mode);
            saveGeneratorState();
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
            saveGeneratorState();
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
    savePromptButton.addEventListener("click", saveCurrentPrompt);
    clearButton.addEventListener("click", clearGenerator);
    clearHistoryButton.addEventListener("click", clearPromptHistory);
    promptHistoryList.addEventListener("click", handleHistoryAction);
    generateAnotherButton.addEventListener("click", generateAnother);
    generateButton.addEventListener("click", () => {});

<<<<<<< HEAD
    restoreGeneratorState();
    loadPromptHistory();
});

// Full-screen decoration shower and mouse glitter trail
(() => {
    function startMagicalEffects() {
        const decorationLayer = document.querySelector(".floating-decorations");

        // Add more falling flowers and sparkles
        if (decorationLayer && !decorationLayer.dataset.showerAdded) {
            const symbols = ["✨", "💖", "🌸", "✦", "💫", "🌷", "✧", "🌼"];
            const decorations = document.createDocumentFragment();

            for (let number = 0; number < 32; number += 1) {
                const decoration = document.createElement("span");

                decoration.className =
                    "floating-decoration extra-floating-decoration";

                decoration.textContent =
                    symbols[Math.floor(Math.random() * symbols.length)];

                decoration.setAttribute("aria-hidden", "true");

                decoration.style.setProperty(
                    "--fall-left",
                    `${Math.random() * 100}vw`
                );

                decoration.style.setProperty(
                    "--fall-speed",
                    `${6 + Math.random() * 8}s`
                );

                decoration.style.setProperty(
                    "--fall-delay",
                    `${-Math.random() * 14}s`
                );

                decoration.style.fontSize =
                    `${14 + Math.random() * 22}px`;

                decorations.appendChild(decoration);
            }

            decorationLayer.appendChild(decorations);
            decorationLayer.dataset.showerAdded = "true";
        }

        // Bright pink mouse glitter trail
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const mouseAvailable = window.matchMedia("(pointer: fine)");

        if (reducedMotion.matches || !mouseAvailable.matches) {
            return;
        }

        const sparkleSymbols = ["✦", "✧", "✨", "⋆"];
        const sparkleColors = [
            "#ff3ca6",
            "#ff75c8",
            "#e948ff",
            "#ffc4e6",
            "#ffffff"
        ];

        let lastSparkleTime = 0;

        document.addEventListener("pointermove", (event) => {
            const currentTime = performance.now();

            if (currentTime - lastSparkleTime < 28) {
                return;
            }

            lastSparkleTime = currentTime;

            // Create two sparkles for a fuller trail
            for (let number = 0; number < 2; number += 1) {
                const sparkle = document.createElement("span");

                sparkle.className = "cursor-spark-sparkle";

                sparkle.textContent =
                    sparkleSymbols[
                        Math.floor(Math.random() * sparkleSymbols.length)
                    ];

                sparkle.style.left =
                    `${event.clientX + (Math.random() * 18 - 9)}px`;

                sparkle.style.top =
                    `${event.clientY + (Math.random() * 18 - 9)}px`;

                sparkle.style.color =
                    sparkleColors[
                        Math.floor(Math.random() * sparkleColors.length)
                    ];

                sparkle.style.setProperty(
                    "--sparkle-size",
                    `${9 + Math.random() * 13}px`
                );

                sparkle.style.setProperty(
                    "--sparkle-x",
                    `${Math.random() * 50 - 25}px`
                );

                sparkle.style.setProperty(
                    "--sparkle-y",
                    `${-20 - Math.random() * 45}px`
                );

                sparkle.style.setProperty(
                    "--sparkle-rotation",
                    `${120 + Math.random() * 300}deg`
                );

                document.body.appendChild(sparkle);

                setTimeout(() => {
                    sparkle.remove();
                }, 900);
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startMagicalEffects);
    } else {
        startMagicalEffects();
    }
})();

// Creative Project Library
(function () {
    "use strict";

    function initializeProjectLibrary() {
        const projectLibraryKey = "cuteCreativeProjectLibraryV1";
        const libraryPanel = document.getElementById(
            "project-library-tool-panel"
        );
        const libraryTab = document.getElementById(
            "project-library-tool-tab"
        );
        const projectList = document.getElementById("creative-project-list");
        const projectCount = document.getElementById(
            "project-library-count"
        );
        const itemCount = document.getElementById(
            "project-library-item-count"
        );
        const filterSelect = document.getElementById(
            "project-library-filter"
        );
        const clearButton = document.getElementById(
            "clear-project-library-button"
        );
        const statusMessage = document.getElementById(
            "project-library-status"
        );

        if (
            !libraryPanel ||
            !libraryTab ||
            !projectList ||
            !projectCount ||
            !itemCount ||
            !filterSelect ||
            !clearButton ||
            !statusMessage
        ) {
            return;
        }

        const typeLabels = {
            "suno-music": "Suno Music",
            marketing: "Marketing",
            "video-animation": "Video Animation",
            "custom-gpt": "Custom GPT"
        };

        const fieldLabels = {
            title: "Song Title",
            inspiration: "Inspiration",
            lyrics: "Lyrics",
            styles: "Styles",
            genre: "Genre",
            vocalGender: "Vocal Gender",
            weirdness: "Weirdness",
            styleInfluence: "Style Influence",
            songType: "Song Type",
            shortDescription: "Short Description",
            fullDescription: "Full Description",
            socialCaptions: "Social Captions",
            hashtags: "Hashtags",
            advertisement: "Advertisement Copy",
            promotionalEmail: "Promotional Email",
            callsToAction: "Calls to Action",
            mockupPrompt: "AI Mockup Prompt",
            productName: "Product Name",
            productType: "Product Type",
            concept: "Video Concept",
            continuityGuide: "Continuity Guide",
            masterStyle: "Master Style",
            negativePrompt: "Negative Prompt",
            totalDuration: "Total Duration",
            creationMode: "Creation Mode",
            name: "GPT Name",
            description: "Description",
            instructions: "Complete Instructions",
            conversationStarters: "Conversation Starters",
            knowledgeFiles: "Suggested Knowledge Files",
            profileImagePrompt: "Profile-Image Prompt",
            category: "Category"
        };

        const fieldOrder = {
            "suno-music": [
                "title",
                "inspiration",
                "lyrics",
                "styles",
                "genre",
                "vocalGender",
                "weirdness",
                "styleInfluence",
                "songType"
            ],
            marketing: [
                "productName",
                "productType",
                "title",
                "shortDescription",
                "fullDescription",
                "socialCaptions",
                "hashtags",
                "advertisement",
                "promotionalEmail",
                "callsToAction",
                "mockupPrompt"
            ],
            "video-animation": [
                "concept",
                "continuityGuide",
                "masterStyle",
                "segments",
                "negativePrompt",
                "totalDuration",
                "creationMode"
            ],
            "custom-gpt": [
                "name",
                "description",
                "instructions",
                "conversationStarters",
                "knowledgeFiles",
                "profileImagePrompt",
                "category"
            ]
        };

        function cleanText(value) {
            return String(value ?? "").replace(/\s+/g, " ").trim();
        }

        function normalizePrompt(value) {
            return cleanText(value).toLocaleLowerCase();
        }

        function readLibrary() {
            try {
                const saved = JSON.parse(
                    localStorage.getItem(projectLibraryKey) || "[]"
                );

                return Array.isArray(saved)
                    ? saved.filter(
                          (item) =>
                              item &&
                              typeof item === "object" &&
                              typeof item.id === "string"
                      )
                    : [];
            } catch (error) {
                return [];
            }
        }

        function writeLibrary(items) {
            try {
                localStorage.setItem(projectLibraryKey, JSON.stringify(items));
                return true;
            } catch (error) {
                return false;
            }
        }

        function setStatus(message, isError = false) {
            statusMessage.textContent = message;
            statusMessage.classList.toggle("error-message", isError);
        }

        function formatDate(value) {
            const date = new Date(value);

            if (Number.isNaN(date.getTime())) {
                return "Saved project";
            }

            return date.toLocaleString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit"
            });
        }

        function titleCase(value) {
            return cleanText(value)
                .replace(/[-_]+/g, " ")
                .replace(/\b\w/g, (letter) => letter.toUpperCase());
        }

        function formatSegments(segments) {
            if (!Array.isArray(segments)) {
                return cleanText(segments);
            }

            return segments
                .map((segment, index) => {
                    if (!segment || typeof segment !== "object") {
                        return String(segment ?? "");
                    }

                    const number = segment.number || index + 1;
                    const seconds = segment.seconds
                        ? ` — ${segment.seconds} seconds`
                        : "";
                    return `SEGMENT ${number}${seconds}\n${String(
                        segment.prompt ?? ""
                    ).trim()}`;
                })
                .filter(Boolean)
                .join("\n\n--------------------\n\n");
        }

        function formatValue(key, value) {
            if (key === "segments") {
                return formatSegments(value);
            }

            if (Array.isArray(value)) {
                return value
                    .map((entry, index) => `${index + 1}. ${entry}`)
                    .join("\n");
            }

            if (value && typeof value === "object") {
                return JSON.stringify(value, null, 2);
            }

            if (key === "totalDuration" && value !== "") {
                return `${value} seconds`;
            }

            return String(value ?? "").trim();
        }

        function formatPackage(item) {
            const content =
                item.content && typeof item.content === "object"
                    ? item.content
                    : {};
            const orderedKeys = fieldOrder[item.type] || Object.keys(content);
            const sections = orderedKeys
                .filter(
                    (key) =>
                        key !== "sourcePrompt" &&
                        key !== "generatedAt" &&
                        content[key] !== undefined &&
                        content[key] !== null &&
                        String(content[key]).trim() !== ""
                )
                .map((key) => {
                    const label =
                        key === "segments"
                            ? "VIDEO SEGMENTS"
                            : (fieldLabels[key] || titleCase(key)).toUpperCase();
                    return `${label}\n${formatValue(key, content[key])}`;
                });

            return sections.join("\n\n--------------------\n\n");
        }

        function groupProjects(items) {
            const groups = new Map();

            items.forEach((item) => {
                const sourcePrompt = cleanText(item.sourcePrompt);
                const key = sourcePrompt
                    ? `prompt:${normalizePrompt(sourcePrompt)}`
                    : `item:${item.id}`;

                if (!groups.has(key)) {
                    groups.set(key, {
                        key,
                        sourcePrompt,
                        items: [],
                        latestSavedAt: item.savedAt || ""
                    });
                }

                const group = groups.get(key);
                group.items.push(item);

                if (
                    new Date(item.savedAt || 0).getTime() >
                    new Date(group.latestSavedAt || 0).getTime()
                ) {
                    group.latestSavedAt = item.savedAt || "";
                }
            });

            return Array.from(groups.values()).sort(
                (first, second) =>
                    new Date(second.latestSavedAt || 0).getTime() -
                    new Date(first.latestSavedAt || 0).getTime()
            );
        }

        function createButton(text, action, itemId = "", projectKey = "") {
            const button = document.createElement("button");
            button.className = "secondary-button";
            button.type = "button";
            button.textContent = text;
            button.dataset.libraryAction = action;

            if (itemId) {
                button.dataset.itemId = itemId;
            }

            if (projectKey) {
                button.dataset.projectKey = projectKey;
            }

            return button;
        }

        function createPackageCard(item, projectKey) {
            const card = document.createElement("article");
            card.className = "saved-package-card";

            const heading = document.createElement("div");
            heading.className = "saved-package-heading";

            const headingText = document.createElement("div");
            const title = document.createElement("h4");
            title.textContent =
                cleanText(item.title) || typeLabels[item.type] || "Saved Package";
            const details = document.createElement("p");
            details.textContent = `${
                typeLabels[item.type] || titleCase(item.type)
            } • ${formatDate(item.savedAt)}`;
            headingText.append(title, details);

            const actions = document.createElement("div");
            actions.className = "saved-package-actions";
            actions.append(
                createButton("Copy Package", "copy-item", item.id),
                createButton("Delete Package", "delete-item", item.id)
            );
            heading.append(headingText, actions);

            const content = document.createElement("pre");
            content.className = "saved-package-content";
            content.textContent = formatPackage(item);

            card.dataset.projectKey = projectKey;
            card.append(heading, content);
            return card;
        }

        function getProjectTitle(group) {
            const promptWords = cleanText(group.sourcePrompt)
                .split(" ")
                .filter(Boolean);

            if (promptWords.length) {
                const shortPrompt = promptWords.slice(0, 9).join(" ");
                return `${shortPrompt}${promptWords.length > 9 ? "…" : ""}`;
            }

            return cleanText(group.items[0]?.title) || "Creative Project";
        }

        function createProjectCard(group) {
            const card = document.createElement("article");
            card.className = "creative-project-card";
            card.dataset.projectKey = group.key;

            const heading = document.createElement("div");
            heading.className = "creative-project-heading";

            const headingText = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = getProjectTitle(group);
            const date = document.createElement("p");
            date.className = "creative-project-date";
            date.textContent = `Last updated ${formatDate(
                group.latestSavedAt
            )}`;
            headingText.append(title, date);

            const actions = document.createElement("div");
            actions.className = "creative-project-actions";
            actions.append(
                createButton(
                    "Copy Full Project",
                    "copy-project",
                    "",
                    group.key
                ),
                createButton(
                    "Delete Project",
                    "delete-project",
                    "",
                    group.key
                )
            );
            heading.append(headingText, actions);

            const body = document.createElement("div");
            body.className = "creative-project-body";

            const chips = document.createElement("div");
            chips.className = "creative-project-types";
            Array.from(new Set(group.items.map((item) => item.type))).forEach(
                (type) => {
                    const chip = document.createElement("span");
                    chip.className = "project-type-chip";
                    chip.textContent = typeLabels[type] || titleCase(type);
                    chips.appendChild(chip);
                }
            );

            const source = document.createElement("div");
            source.className = "creative-project-source";
            const sourceLabel = document.createElement("strong");
            sourceLabel.textContent = "Source Image Prompt";
            const sourceText = document.createElement("p");
            sourceText.textContent =
                group.sourcePrompt || "No source image prompt was saved.";
            source.append(sourceLabel, sourceText);

            const packages = document.createElement("div");
            packages.className = "saved-package-list";
            group.items
                .slice()
                .sort(
                    (first, second) =>
                        new Date(second.savedAt || 0).getTime() -
                        new Date(first.savedAt || 0).getTime()
                )
                .forEach((item) =>
                    packages.appendChild(createPackageCard(item, group.key))
                );

            body.append(chips, source, packages);
            card.append(heading, body);
            return card;
        }

        function renderLibrary() {
            const items = readLibrary();
            const allGroups = groupProjects(items);
            const selectedType = filterSelect.value;
            const visibleGroups =
                selectedType === "all"
                    ? allGroups
                    : allGroups.filter((group) =>
                          group.items.some(
                              (item) => item.type === selectedType
                          )
                      );
            const visibleItems = visibleGroups.reduce(
                (total, group) => total + group.items.length,
                0
            );

            projectCount.textContent = `${visibleGroups.length} ${
                visibleGroups.length === 1 ? "Project" : "Projects"
            }`;
            itemCount.textContent = `${visibleItems} saved ${
                visibleItems === 1 ? "package" : "packages"
            }`;
            projectList.replaceChildren();

            if (!visibleGroups.length) {
                const empty = document.createElement("div");
                empty.className = "project-library-empty";
                const icon = document.createElement("span");
                icon.setAttribute("aria-hidden", "true");
                icon.textContent = "📚";
                const title = document.createElement("h3");
                title.textContent = items.length
                    ? "No matching projects"
                    : "No saved projects yet";
                const message = document.createElement("p");
                message.textContent = items.length
                    ? "Choose All Projects or another package type."
                    : "Create a package in Suno Music, Marketing, Video Animation, or Custom GPT, then choose Save to Project Library.";
                empty.append(icon, title, message);
                projectList.appendChild(empty);
                return;
            }

            visibleGroups.forEach((group) =>
                projectList.appendChild(createProjectCard(group))
            );
        }

        function getGroupByKey(projectKey) {
            return groupProjects(readLibrary()).find(
                (group) => group.key === projectKey
            );
        }

        function formatFullProject(group) {
            const packageSections = group.items.map((item, index) =>
                [
                    `PACKAGE ${index + 1}: ${
                        typeLabels[item.type] || titleCase(item.type)
                    } — ${cleanText(item.title) || "Saved Package"}`,
                    formatPackage(item)
                ].join("\n\n")
            );

            return [
                "CREATIVE PROJECT",
                `SOURCE IMAGE PROMPT\n${
                    group.sourcePrompt || "No source image prompt was saved."
                }`,
                ...packageSections
            ].join("\n\n========================================\n\n");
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

        projectList.addEventListener("click", async (event) => {
            const button = event.target.closest("[data-library-action]");

            if (!button) {
                return;
            }

            const action = button.dataset.libraryAction;
            const items = readLibrary();

            if (action === "copy-item") {
                const item = items.find(
                    (savedItem) => savedItem.id === button.dataset.itemId
                );

                if (!item) {
                    setStatus("That saved package could not be found.", true);
                    return;
                }

                try {
                    await copyText(formatPackage(item));
                    setStatus("The saved package was copied.");
                } catch (error) {
                    setStatus("The saved package could not be copied.", true);
                }
                return;
            }

            if (action === "copy-project") {
                const group = getGroupByKey(button.dataset.projectKey);

                if (!group) {
                    setStatus("That creative project could not be found.", true);
                    return;
                }

                try {
                    await copyText(formatFullProject(group));
                    setStatus("The complete creative project was copied.");
                } catch (error) {
                    setStatus("The creative project could not be copied.", true);
                }
                return;
            }

            if (action === "delete-item") {
                const item = items.find(
                    (savedItem) => savedItem.id === button.dataset.itemId
                );

                if (!item) {
                    return;
                }

                if (!window.confirm(`Delete “${item.title || "this package"}”?`)) {
                    return;
                }

                if (
                    !writeLibrary(
                        items.filter(
                            (savedItem) => savedItem.id !== item.id
                        )
                    )
                ) {
                    setStatus("That package could not be deleted.", true);
                    return;
                }

                renderLibrary();
                setStatus("The saved package was deleted.");
                return;
            }

            if (action === "delete-project") {
                const group = getGroupByKey(button.dataset.projectKey);

                if (!group) {
                    return;
                }

                if (!window.confirm("Delete this complete creative project?")) {
                    return;
                }

                const groupIds = new Set(group.items.map((item) => item.id));

                if (
                    !writeLibrary(
                        items.filter((item) => !groupIds.has(item.id))
                    )
                ) {
                    setStatus("That project could not be deleted.", true);
                    return;
                }

                renderLibrary();
                setStatus("The creative project was deleted.");
            }
        });

        filterSelect.addEventListener("change", () => {
            renderLibrary();
            setStatus("");
        });

        clearButton.addEventListener("click", () => {
            const items = readLibrary();

            if (!items.length) {
                setStatus("Your Creative Project Library is already empty.");
                return;
            }

            if (!window.confirm("Clear every saved creative project?")) {
                return;
            }

            if (!writeLibrary([])) {
                setStatus("The library could not be cleared.", true);
                return;
            }

            renderLibrary();
            setStatus("Your Creative Project Library was cleared.");
        });

        libraryTab.addEventListener("click", () => {
            renderLibrary();
            setStatus("");
        });

        window.addEventListener("storage", (event) => {
            if (event.key === projectLibraryKey) {
                renderLibrary();
            }
        });

        renderLibrary();
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeProjectLibrary
        );
    } else {
        initializeProjectLibrary();
    }
})();

// Creative tool tabs and browser-only Suno music package generator
(() => {
    function initializeSunoMusicTool() {
        const toolTabs = Array.from(
            document.querySelectorAll(".creative-tool-tab")
        );
        const toolPanels = Array.from(
            document.querySelectorAll(".creative-tool-panel")
        );
        const sunoForm = document.getElementById("suno-music-form");

        if (!toolTabs.length || !toolPanels.length || !sunoForm) {
            return;
        }

        const imagePromptInput = document.getElementById("suno-image-prompt");
        const useCurrentPromptButton = document.getElementById(
            "use-current-image-prompt-button"
        );
        const songTypeSelect = document.getElementById("suno-song-type");
        const genreSelect = document.getElementById("suno-genre");
        const moodSelect = document.getElementById("suno-mood");
        const vocalSelect = document.getElementById("suno-vocal-gender");
        const weirdnessInput = document.getElementById("suno-weirdness");
        const weirdnessValue = document.getElementById(
            "suno-weirdness-value"
        );
        const styleInfluenceInput = document.getElementById(
            "suno-style-influence"
        );
        const styleInfluenceValue = document.getElementById(
            "suno-style-influence-value"
        );
        const customDetailsInput = document.getElementById(
            "suno-custom-details"
        );
        const randomizeButton = document.getElementById(
            "randomize-suno-button"
        );
        const clearButton = document.getElementById("clear-suno-button");
        const sunoResults = document.getElementById("suno-results");
        const copyPackageButton = document.getElementById(
            "copy-suno-package-button"
        );
        const saveProjectButton = document.getElementById(
            "save-suno-project-button"
        );
        const statusMessage = document.getElementById("suno-status-message");

        const outputElements = {
            title: document.getElementById("suno-title-output"),
            inspiration: document.getElementById("suno-inspiration-output"),
            lyrics: document.getElementById("suno-lyrics-output"),
            styles: document.getElementById("suno-styles-output"),
            genre: document.getElementById("suno-genre-output"),
            vocalGender: document.getElementById("suno-vocal-output"),
            weirdness: document.getElementById("suno-weirdness-output"),
            styleInfluence: document.getElementById(
                "suno-style-influence-output"
            )
        };

        const songHistoryKey = "cuteGreetingSunoSongHistoryV1";
        const projectLibraryKey = "cuteCreativeProjectLibraryV1";
        const maximumSongHistory = 150;
        const maximumProjects = 50;
        let currentSunoPackage = null;

        const characters = [
            "woodland sprite", "baby dragon", "red panda", "butterfly",
            "hedgehog", "chipmunk", "duckling", "elephant", "capybara",
            "ladybug", "penguin", "unicorn", "alpaca", "beaver", "bunny",
            "hamster", "giraffe", "kitten", "raccoon", "squirrel", "turtle",
            "panda", "piglet", "puppy", "mouse", "fairy", "lamb", "llama",
            "otter", "sloth", "snail", "chick", "deer", "koala", "seal",
            "frog", "bear", "fox", "bee"
        ];

        const settings = [
            "enchanted castle courtyard", "butterfly conservatory",
            "candy-colored village", "colorful flower garden",
            "cozy bedroom nook", "cozy flower cottage", "forest tea party",
            "gingerbread village", "pastel rainbow valley",
            "rainy flower garden", "winter cabin garden", "autumn pumpkin patch",
            "beach at sunrise", "cherry blossom park", "cloud kingdom",
            "enchanted woodland", "fairy village", "firefly forest",
            "flower market", "lavender field", "magical garden",
            "moonlit meadow", "mushroom village", "picnic meadow",
            "pumpkin cottage", "snowy woodland", "spring orchard",
            "starlit garden", "sunflower field", "sunlit meadow",
            "sunny outdoor scene", "waterfall garden", "whimsical library",
            "winter wonderland", "crystal cave", "daisy field", "lily pond",
            "rose garden", "tiny bakery", "tulip farm"
        ];

        const activities = [
            "jumping in sparkling rain puddles", "carrying a basket of flowers",
            "resting beneath a flower umbrella", "dancing in the sunshine",
            "painting a cheerful sign", "baking tiny treats", "blowing bubbles",
            "building a snow friend", "catching falling leaves",
            "celebrating a birthday", "decorating cupcakes", "flying a kite",
            "gathering seashells", "giving a flower bouquet",
            "greeting the sunrise", "having a garden picnic",
            "holding a bright flower", "hugging a heart-shaped pillow",
            "making a flower crown", "picking apples", "planting tiny seeds",
            "playing a ukulele", "reading a little book", "riding a bicycle",
            "roasting marshmallows", "sharing a warm hug", "singing to birds",
            "sipping from a tiny teacup", "sleeping on a fluffy cloud",
            "stargazing", "taking a cozy nap", "tending fairy lights",
            "watering colorful flowers", "watching butterflies", "waving hello",
            "wearing a flower crown", "wrapping a gift",
            "writing a thank-you note"
        ];

        const themes = [
            "new beginnings", "self-belief", "self-care", "self-love",
            "abundance", "acceptance", "balance", "bravery", "calm",
            "celebration", "change", "confidence", "creativity", "dreams",
            "encouragement", "energy", "faith", "family", "focus",
            "forgiveness", "friendship", "gratitude", "growth", "healing",
            "hope", "joy", "kindness", "mindfulness", "motivation",
            "patience", "peace", "positivity", "purpose", "resilience",
            "rest", "strength", "success", "trust", "worthiness"
        ];

        const titlePatterns = [
            ({ theme }) => `Where ${titleCase(theme)} Blooms`,
            ({ setting }) => `Light in the ${titleCase(setting)}`,
            ({ subject, theme }) => `${titleCase(subject)} Heart, ${titleCase(theme)} Soul`,
            ({ theme }) => `A Little More ${titleCase(theme)}`,
            ({ subject }) => `${titleCase(subject)} in the Morning Light`,
            ({ setting }) => `Magic Over ${titleCase(setting)}`,
            ({ theme }) => `Carry the ${titleCase(theme)}`, 
            ({ subject, setting }) => `${titleCase(subject)} of the ${titleCase(setting)}`,
            ({ theme }) => `${titleCase(theme)} Is Calling`,
            ({ setting }) => `Dancing Through the ${titleCase(setting)}`,
            ({ theme }) => `This Is Our ${titleCase(theme)}`, 
            ({ subject }) => `${titleCase(subject)} Keeps Shining`
        ];

        const openingLines = [
            ({ setting }) => `Morning paints the ${setting} gold`,
            ({ subject }) => `A little ${subject} wakes with a song`,
            ({ activity, setting }) => `While ${activity} in the ${setting}`,
            ({ setting }) => `Soft light settles over the ${setting}`,
            ({ subject, activity }) => `The ${subject} starts ${activity}`,
            ({ theme }) => `A brand-new spark of ${theme} arrives`,
            ({ setting }) => `The whole ${setting} begins to glow`,
            ({ subject }) => `One brave ${subject} steps into the day`
        ];

        const journeyLines = [
            ({ theme }) => `Every small step makes room for ${theme}`,
            ({ setting }) => `The breeze carries laughter through the ${setting}`,
            ({ subject }) => `The ${subject} knows there is more to discover`,
            ({ activity }) => `There is a little wonder in ${activity}`,
            ({ theme }) => `Nothing can dim this growing ${theme}`,
            ({ subject }) => `With an open heart, the ${subject} moves on`,
            ({ setting }) => `New colors awaken across the ${setting}`,
            ({ theme }) => `A quiet voice says, choose ${theme} again`
        ];

        const chorusLines = [
            ({ theme }) => `Shine, shine, let the ${theme} show`,
            ({ setting }) => `Let your bright heart light the ${setting}`,
            ({ subject }) => `Sing it out, little ${subject}, sing it true`,
            ({ theme }) => `Hold on to ${theme} wherever you go`,
            ({ activity }) => `Keep ${activity}, let your spirit fly`,
            ({ theme }) => `${titleCase(theme)} is a rhythm we already know`,
            ({ setting }) => `There is room for a dream in the ${setting}`,
            ({ subject, theme }) => `Little ${subject}, carry that ${theme} home`
        ];

        const bridgeLines = [
            ({ theme }) => `When the road feels quiet, ${theme} stays near`,
            ({ subject }) => `The ${subject} lifts a hopeful face to the sky`,
            ({ setting }) => `Even the shadows sparkle in the ${setting}`,
            ({ activity }) => `One more moment of ${activity} changes everything`,
            ({ theme }) => `Breathe it in and let ${theme} lead`,
            ({ subject, setting }) => `The ${subject} finds a new path through the ${setting}`
        ];

        const closingLines = [
            ({ theme }) => `We carry this ${theme} into tomorrow`,
            ({ subject }) => `The little ${subject} keeps shining on`,
            ({ setting }) => `And music lingers over the ${setting}`,
            ({ theme }) => `This bright ${theme} has only just begun`,
            ({ activity }) => `Keep ${activity} beneath the open sky`,
            ({ subject, theme }) => `${titleCase(subject)} heart, full of ${theme}`
        ];

        const genreDetails = {
            afrobeats: "bright percussion, warm bass, rhythmic guitar, danceable groove",
            blues: "expressive guitar, soulful keys, steady drums, warm live-room sound",
            "children's music": "playful bells, handclaps, ukulele, cheerful sing-along melody",
            "christian and gospel": "uplifting piano, rich choir harmonies, live drums, soaring build",
            country: "acoustic guitar, light fiddle, warm drums, memorable storytelling melody",
            "dance pop": "glossy synths, punchy drums, bright hooks, energetic dance rhythm",
            disco: "funky bass, sparkling strings, rhythmic guitar, four-on-the-floor drums",
            edm: "shimmering synths, rising builds, powerful drops, crisp electronic drums",
            folk: "acoustic guitar, soft percussion, organic harmonies, intimate storytelling",
            funk: "syncopated bass, rhythmic guitar, brass accents, playful drums",
            "hip-hop": "crisp drums, deep bass, melodic hook, confident rhythmic flow",
            holiday: "sleigh bells, warm strings, bright piano, festive layered harmonies",
            "indie pop": "airy guitars, dreamy synths, relaxed drums, charming melodic hook",
            jazz: "warm piano, upright bass, brushed drums, colorful chord changes",
            "lo-fi": "soft keys, mellow beat, vinyl texture, gentle atmospheric layers",
            "musical theater": "cinematic piano, orchestral lift, expressive vocals, dramatic finale",
            pop: "catchy melody, polished drums, bright synths, memorable chorus",
            "pop rock": "driving guitars, energetic drums, bold chorus, polished production",
            "r&b": "smooth keys, deep bass, silky harmonies, relaxed modern groove",
            reggae: "offbeat guitar, round bass, relaxed drums, sunny melodic phrasing",
            rock: "electric guitars, live drums, powerful hook, energetic performance",
            soul: "warm organ, expressive rhythm section, rich harmonies, heartfelt lead vocal",
            trap: "deep 808 bass, crisp hi-hats, atmospheric melody, modern rhythmic flow"
        };

        const moodDetails = {
            "bold and empowering": "confident, rising, and triumphant",
            "calm and peaceful": "gentle, spacious, and soothing",
            "cheerful and playful": "bouncy, colorful, and joyful",
            "dreamy and magical": "shimmering, whimsical, and enchanted",
            "emotional and heartfelt": "tender, sincere, and emotionally warm",
            "energetic and exciting": "fast-moving, bright, and celebratory",
            "hopeful and uplifting": "inspiring, radiant, and encouraging",
            "romantic and warm": "soft, affectionate, and glowing"
        };

        function randomItem(items) {
            return items[Math.floor(Math.random() * items.length)];
        }

        function titleCase(text) {
            return String(text)
                .split(/\s+/)
                .map((word) =>
                    word ? word.charAt(0).toUpperCase() + word.slice(1) : ""
                )
                .join(" ");
        }

        function cleanText(text) {
            return String(text || "").replace(/\s+/g, " ").trim();
        }

        function readStorage(key, fallbackValue) {
            try {
                const value = window.localStorage.getItem(key);
                return value ? JSON.parse(value) : fallbackValue;
            } catch (error) {
                return fallbackValue;
            }
        }

        function writeStorage(key, value) {
            try {
                window.localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                return false;
            }
        }

        function setStatus(message, isError = false) {
            statusMessage.textContent = message;
            statusMessage.classList.toggle("error", isError);
        }

        function activateTool(toolName) {
            toolTabs.forEach((button) => {
                const isActive = button.dataset.tool === toolName;
                button.classList.toggle("active", isActive);
                button.setAttribute("aria-selected", String(isActive));
                button.tabIndex = isActive ? 0 : -1;
            });

            toolPanels.forEach((panel) => {
                const isActive = panel.id === `${toolName}-tool-panel`;
                panel.classList.toggle("active", isActive);
                panel.hidden = !isActive;
            });
        }

        function getCurrentImagePrompt() {
            const bundleOutput = document.getElementById("bundle-output");

            if (bundleOutput && !bundleOutput.hidden) {
                const bundlePrompts = Array.from(
                    document.querySelectorAll(".bundle-prompt-card p")
                )
                    .map((paragraph) => paragraph.textContent.trim())
                    .filter(Boolean);

                if (bundlePrompts.length) {
                    return bundlePrompts.join("\n\n");
                }
            }

            const generatedPrompt = document.getElementById("generated-prompt");
            return generatedPrompt ? generatedPrompt.value.trim() : "";
        }

        function findPromptPhrase(prompt, phrases, fallback) {
            const lowerPrompt = prompt.toLowerCase();
            return phrases.find((phrase) => lowerPrompt.includes(phrase)) || fallback;
        }

        function analyzeImagePrompt(prompt) {
            const subject = findPromptPhrase(prompt, characters, "dreamer");
            const setting = findPromptPhrase(prompt, settings, "bright magical world");
            const activity = findPromptPhrase(prompt, activities, "following a joyful dream");
            const theme = findPromptPhrase(prompt, themes, "hope");
            const quotedText = Array.from(
                prompt.matchAll(/[“\"]([^”\"]{4,180})[”\"]/g)
            ).map((match) => cleanText(match[1]));
            const message = quotedText.length
                ? quotedText[quotedText.length - 1]
                : `Keep choosing ${theme}, one beautiful step at a time.`;

            return { subject, setting, activity, theme, message };
        }

        function createLine(bank, context, usedLines) {
            const available = bank.filter(
                (lineMaker) => !usedLines.has(lineMaker(context))
            );
            const lineMaker = randomItem(available.length ? available : bank);
            const line = lineMaker(context);
            usedLines.add(line);
            return line;
        }

        function createFullSongLyrics(context) {
            const usedLines = new Set();
            const line = (bank) => createLine(bank, context, usedLines);
            const chorus = [
                line(chorusLines),
                line(chorusLines),
                line(chorusLines),
                line(chorusLines)
            ];

            return [
                "[Verse 1]",
                line(openingLines),
                line(journeyLines),
                line(openingLines),
                line(journeyLines),
                "",
                "[Pre-Chorus]",
                line(journeyLines),
                line(journeyLines),
                "",
                "[Chorus]",
                ...chorus,
                "",
                "[Verse 2]",
                line(openingLines),
                line(journeyLines),
                line(openingLines),
                line(journeyLines),
                "",
                "[Bridge]",
                line(bridgeLines),
                line(bridgeLines),
                line(bridgeLines),
                "",
                "[Final Chorus]",
                ...chorus,
                line(closingLines),
                "",
                "[Outro]",
                line(closingLines)
            ].join("\n");
        }

        function createLyricsOnly(context) {
            const usedLines = new Set();
            const line = (bank) => createLine(bank, context, usedLines);
            const chorus = [
                line(chorusLines),
                line(chorusLines),
                line(chorusLines)
            ];

            return [
                "[Verse 1]",
                line(openingLines),
                line(journeyLines),
                line(openingLines),
                "",
                "[Chorus]",
                ...chorus,
                "",
                "[Verse 2]",
                line(openingLines),
                line(journeyLines),
                line(journeyLines),
                "",
                "[Chorus]",
                ...chorus,
                "",
                "[Outro]",
                line(closingLines)
            ].join("\n");
        }

        function createJingleLyrics(context) {
            const usedLines = new Set();
            const line = (bank) => createLine(bank, context, usedLines);

            return [
                "[Jingle]",
                line(openingLines),
                line(chorusLines),
                line(chorusLines),
                line(journeyLines),
                line(closingLines)
            ].join("\n");
        }

        function createVocalChoice(selectedValue) {
            if (selectedValue !== "automatic") {
                return selectedValue;
            }

            return randomItem([
                "female vocals",
                "male vocals",
                "mixed vocals"
            ]);
        }

        function buildSunoPackage() {
            const prompt = cleanText(imagePromptInput.value);
            const context = analyzeImagePrompt(prompt);
            const genre = genreSelect.value || randomItem(
                Array.from(genreSelect.options)
                    .map((option) => option.value)
                    .filter(Boolean)
            );
            const mood = moodSelect.value || randomItem(
                Array.from(moodSelect.options)
                    .map((option) => option.value)
                    .filter(Boolean)
            );
            const vocalGender = createVocalChoice(vocalSelect.value);
            const songType = songTypeSelect.value;
            const usedTitles = readStorage(songHistoryKey, [])
                .map((item) => item.title)
                .filter(Boolean);
            const availableTitlePatterns = titlePatterns.filter(
                (pattern) => !usedTitles.includes(pattern(context))
            );
            const title = randomItem(
                availableTitlePatterns.length
                    ? availableTitlePatterns
                    : titlePatterns
            )(context);

            let lyrics;

            if (songType === "jingle") {
                lyrics = createJingleLyrics(context);
            } else if (songType === "lyrics-only") {
                lyrics = createLyricsOnly(context);
            } else {
                lyrics = createFullSongLyrics(context);
            }

            const customDetails = cleanText(customDetailsInput.value);
            const styleDetails = genreDetails[genre] || genreDetails.pop;
            const moodDescription = moodDetails[mood] || moodDetails["hopeful and uplifting"];
            const inspiration = [
                `A ${mood} ${genre} creation inspired by a ${context.subject} ${context.activity} in a ${context.setting}.`,
                `The emotional center is ${context.theme}, guided by the message: “${context.message}”`,
                customDetails ? `Additional direction: ${customDetails}` : ""
            ].filter(Boolean).join(" ");
            const styles = [
                genre,
                moodDescription,
                styleDetails,
                vocalGender,
                songType === "jingle" ? "short memorable advertising-style hook" : "clear verse and chorus structure",
                "original melody",
                "clean polished production"
            ].join(", ");

            return {
                title,
                inspiration,
                lyrics,
                styles,
                genre: titleCase(genre),
                vocalGender: titleCase(vocalGender),
                weirdness: `${weirdnessInput.value}%`,
                styleInfluence: `${styleInfluenceInput.value}%`,
                sourcePrompt: prompt,
                songType,
                generatedAt: new Date().toISOString()
            };
        }

        function generateUniqueSunoPackage() {
            const history = readStorage(songHistoryKey, []);
            const previousLyrics = new Set(
                history.map((item) => item.lyrics).filter(Boolean)
            );
            let songPackage = buildSunoPackage();
            let attempts = 0;

            while (previousLyrics.has(songPackage.lyrics) && attempts < 40) {
                songPackage = buildSunoPackage();
                attempts += 1;
            }

            const updatedHistory = [
                {
                    title: songPackage.title,
                    lyrics: songPackage.lyrics,
                    generatedAt: songPackage.generatedAt
                },
                ...history.filter((item) => item.lyrics !== songPackage.lyrics)
            ].slice(0, maximumSongHistory);

            writeStorage(songHistoryKey, updatedHistory);
            return songPackage;
        }

        function showSunoPackage(songPackage) {
            Object.entries(outputElements).forEach(([key, element]) => {
                if (element) {
                    element.value = songPackage[key] || "";
                }
            });

            sunoResults.hidden = false;
            currentSunoPackage = songPackage;
            setStatus("Your ready-to-copy Suno package is complete.");
            sunoResults.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        function formatSunoPackage(songPackage) {
            return [
                `SONG TITLE\n${songPackage.title}`,
                `INSPIRATION\n${songPackage.inspiration}`,
                `LYRICS\n${songPackage.lyrics}`,
                `STYLES\n${songPackage.styles}`,
                `GENRE\n${songPackage.genre}`,
                `VOCAL GENDER\n${songPackage.vocalGender}`,
                `WEIRDNESS\n${songPackage.weirdness}`,
                `STYLE INFLUENCE\n${songPackage.styleInfluence}`
            ].join("\n\n--------------------\n\n");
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

        function randomizeSelect(select) {
            const availableOptions = Array.from(select.options).filter(
                (option) => option.value && option.value !== "automatic"
            );

            if (availableOptions.length) {
                select.value = randomItem(availableOptions).value;
            }
        }

        function updateRangeLabels() {
            weirdnessValue.textContent = `${weirdnessInput.value}%`;
            styleInfluenceValue.textContent = `${styleInfluenceInput.value}%`;
        }

        function clearSunoTool() {
            sunoForm.reset();
            updateRangeLabels();
            Object.values(outputElements).forEach((element) => {
                if (element) {
                    element.value = "";
                }
            });
            sunoResults.hidden = true;
            currentSunoPackage = null;
            setStatus("");
        }

        function saveCurrentSunoProject() {
            if (!currentSunoPackage) {
                setStatus("Generate a Suno package before saving it.", true);
                return;
            }

            const projects = readStorage(projectLibraryKey, []);
            const project = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                type: "suno-music",
                title: currentSunoPackage.title,
                sourcePrompt: currentSunoPackage.sourcePrompt,
                content: currentSunoPackage,
                savedAt: new Date().toISOString()
            };
            const updatedProjects = [
                project,
                ...projects.filter(
                    (item) =>
                        item?.content?.lyrics !== currentSunoPackage.lyrics
                )
            ].slice(0, maximumProjects);

            if (!writeStorage(projectLibraryKey, updatedProjects)) {
                setStatus("This browser could not save the project.", true);
                return;
            }

            setStatus("Saved to your Creative Project Library.");
        }

        toolTabs.forEach((button) => {
            button.addEventListener("click", () => {
                activateTool(button.dataset.tool);
            });

            button.addEventListener("keydown", (event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
                    return;
                }

                event.preventDefault();
                const currentIndex = toolTabs.indexOf(button);
                const direction = event.key === "ArrowRight" ? 1 : -1;
                const nextIndex =
                    (currentIndex + direction + toolTabs.length) %
                    toolTabs.length;
                toolTabs[nextIndex].focus();
                toolTabs[nextIndex].click();
            });
        });

        useCurrentPromptButton.addEventListener("click", () => {
            const currentPrompt = getCurrentImagePrompt();

            if (!currentPrompt) {
                setStatus(
                    "Create an image prompt first, then try this button again.",
                    true
                );
                return;
            }

            imagePromptInput.value = currentPrompt;
            setStatus("Your current image prompt is ready for song creation.");
        });

        weirdnessInput.addEventListener("input", updateRangeLabels);
        styleInfluenceInput.addEventListener("input", updateRangeLabels);

        randomizeButton.addEventListener("click", () => {
            randomizeSelect(songTypeSelect);
            randomizeSelect(genreSelect);
            randomizeSelect(moodSelect);
            randomizeSelect(vocalSelect);
            weirdnessInput.value = String(
                Math.round((15 + Math.random() * 70) / 5) * 5
            );
            styleInfluenceInput.value = String(
                Math.round((45 + Math.random() * 50) / 5) * 5
            );
            updateRangeLabels();
            setStatus("Your Suno choices have been randomized.");
        });

        clearButton.addEventListener("click", clearSunoTool);

        sunoForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!cleanText(imagePromptInput.value)) {
                setStatus(
                    "Add an image prompt or use your current generated prompt first.",
                    true
                );
                imagePromptInput.focus();
                return;
            }

            showSunoPackage(generateUniqueSunoPackage());
        });

        document.querySelectorAll(".suno-copy-button").forEach((button) => {
            button.addEventListener("click", async () => {
                const target = document.getElementById(button.dataset.copyTarget);

                if (!target || !target.value.trim()) {
                    setStatus("Generate a Suno package before copying.", true);
                    return;
                }

                try {
                    await copyText(target.value);
                    const originalText = button.textContent;
                    button.textContent = "Copied!";
                    setStatus("That section was copied.");
                    window.setTimeout(() => {
                        button.textContent = originalText;
                    }, 1600);
                } catch (error) {
                    setStatus("That section could not be copied.", true);
                }
            });
        });

        copyPackageButton.addEventListener("click", async () => {
            if (!currentSunoPackage) {
                setStatus("Generate a Suno package before copying.", true);
                return;
            }

            try {
                await copyText(formatSunoPackage(currentSunoPackage));
                setStatus("The complete Suno package was copied.");
            } catch (error) {
                setStatus("The Suno package could not be copied.", true);
            }
        });

        saveProjectButton.addEventListener("click", saveCurrentSunoProject);
        updateRangeLabels();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeSunoMusicTool);
    } else {
        initializeSunoMusicTool();
    }
})();

// Browser-only complete marketing package and mockup prompt generator
(() => {
    function initializeMarketingTool() {
        const marketingForm = document.getElementById("marketing-form");

        if (!marketingForm) {
            return;
        }

        const imagePromptInput = document.getElementById(
            "marketing-image-prompt"
        );
        const useCurrentPromptButton = document.getElementById(
            "use-current-prompt-marketing-button"
        );
        const productNameInput = document.getElementById(
            "marketing-product-name"
        );
        const productTypeSelect = document.getElementById(
            "marketing-product-type"
        );
        const priceInput = document.getElementById("marketing-price");
        const businessNameInput = document.getElementById(
            "marketing-business-name"
        );
        const websiteInput = document.getElementById("marketing-website");
        const audienceInput = document.getElementById("marketing-audience");
        const toneSelect = document.getElementById("marketing-tone");
        const platformSelect = document.getElementById(
            "marketing-primary-platform"
        );
        const customDetailsInput = document.getElementById(
            "marketing-custom-details"
        );
        const mockupTypeSelect = document.getElementById(
            "mockup-product-type"
        );
        const customMockupGroup = document.getElementById(
            "custom-mockup-type-group"
        );
        const customMockupInput = document.getElementById(
            "custom-mockup-type"
        );
        const mockupSceneSelect = document.getElementById(
            "mockup-scene-style"
        );
        const mockupFormatSelect = document.getElementById("mockup-format");
        const mockupCustomTextInput = document.getElementById(
            "mockup-custom-text"
        );
        const randomizeButton = document.getElementById(
            "randomize-marketing-button"
        );
        const clearButton = document.getElementById("clear-marketing-button");
        const marketingResults = document.getElementById(
            "marketing-results"
        );
        const copyPackageButton = document.getElementById(
            "copy-marketing-package-button"
        );
        const saveProjectButton = document.getElementById(
            "save-marketing-project-button"
        );
        const statusMessage = document.getElementById(
            "marketing-status-message"
        );

        const outputElements = {
            title: document.getElementById("marketing-title-output"),
            shortDescription: document.getElementById(
                "marketing-short-description-output"
            ),
            fullDescription: document.getElementById(
                "marketing-full-description-output"
            ),
            socialCaptions: document.getElementById(
                "marketing-social-output"
            ),
            hashtags: document.getElementById("marketing-hashtags-output"),
            advertisement: document.getElementById("marketing-ad-output"),
            promotionalEmail: document.getElementById(
                "marketing-email-output"
            ),
            callsToAction: document.getElementById("marketing-cta-output"),
            mockupPrompt: document.getElementById("marketing-mockup-output")
        };

        const projectLibraryKey = "cuteCreativeProjectLibraryV1";
        const maximumProjects = 50;
        let currentMarketingPackage = null;

        const characters = [
            "woodland sprite", "baby dragon", "red panda", "butterfly",
            "hedgehog", "chipmunk", "duckling", "elephant", "capybara",
            "ladybug", "penguin", "unicorn", "alpaca", "beaver", "bunny",
            "hamster", "giraffe", "kitten", "raccoon", "squirrel", "turtle",
            "panda", "piglet", "puppy", "mouse", "fairy", "lamb", "llama",
            "otter", "sloth", "snail", "chick", "deer", "koala", "seal",
            "frog", "bear", "fox", "bee"
        ];

        const settings = [
            "enchanted castle courtyard", "butterfly conservatory",
            "candy-colored village", "colorful flower garden",
            "cozy bedroom nook", "cozy flower cottage", "forest tea party",
            "gingerbread village", "pastel rainbow valley",
            "rainy flower garden", "winter cabin garden", "autumn pumpkin patch",
            "beach at sunrise", "cherry blossom park", "cloud kingdom",
            "enchanted woodland", "fairy village", "firefly forest",
            "flower market", "lavender field", "magical garden",
            "moonlit meadow", "mushroom village", "picnic meadow",
            "pumpkin cottage", "snowy woodland", "spring orchard",
            "starlit garden", "sunflower field", "sunlit meadow",
            "waterfall garden", "whimsical library", "crystal cave",
            "daisy field", "lily pond", "rose garden", "tiny bakery",
            "tulip farm"
        ];

        const artStyles = [
            "exaggerated chibi illustration", "glossy clay illustration",
            "soft plush illustration", "detailed watercolor illustration",
            "kawaii digital illustration", "children's book illustration",
            "whimsical storybook illustration", "sticker-style illustration",
            "polished cute 3D illustration", "dreamy pastel illustration",
            "retro postcard illustration", "amigurumi crochet illustration",
            "needle-felted illustration", "colored pencil illustration",
            "claymation-style illustration", "flat vector illustration"
        ];

        const headlineOpeners = [
            "Bring More Joy to Your Next Creative Project",
            "Turn an Ordinary Project Into Something Unforgettable",
            "Your Next Favorite Creative Find Is Here",
            "Create Something Cheerful in Minutes",
            "Add a Little Magic to Everything You Make",
            "Make Your Next Project Stand Out Beautifully"
        ];

        const benefitOpeners = [
            "Designed to save time while keeping every project polished and personality-filled.",
            "A cheerful creative resource made for easy, flexible, and inspiring use.",
            "Created to help you move from idea to finished project with less guesswork.",
            "Packed with charm, color, and creative possibilities for your next project.",
            "An easy way to give your creations a coordinated and professional finish."
        ];

        const callToActions = [
            "Shop now and start creating.",
            "Add it to your creative collection today.",
            "Bring your next idea to life.",
            "Create something beautiful today.",
            "Get yours and start designing.",
            "Make it yours today.",
            "Start your next project with confidence.",
            "Tap to shop the complete collection.",
            "Give your creativity a cheerful new spark.",
            "Visit the shop and discover more."
        ];

        function randomItem(items) {
            return items[Math.floor(Math.random() * items.length)];
        }

        function cleanText(text) {
            return String(text || "").replace(/\s+/g, " ").trim();
        }

        function titleCase(text) {
            return cleanText(text)
                .split(" ")
                .map((word) =>
                    word ? word.charAt(0).toUpperCase() + word.slice(1) : ""
                )
                .join(" ");
        }

        function readStorage(key, fallbackValue) {
            try {
                const value = window.localStorage.getItem(key);
                return value ? JSON.parse(value) : fallbackValue;
            } catch (error) {
                return fallbackValue;
            }
        }

        function writeStorage(key, value) {
            try {
                window.localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                return false;
            }
        }

        function setStatus(message, isError = false) {
            statusMessage.textContent = message;
            statusMessage.classList.toggle("error", isError);
        }

        function getCurrentImagePrompt() {
            const bundleOutput = document.getElementById("bundle-output");

            if (bundleOutput && !bundleOutput.hidden) {
                const bundlePrompts = Array.from(
                    document.querySelectorAll(".bundle-prompt-card p")
                )
                    .map((paragraph) => paragraph.textContent.trim())
                    .filter(Boolean);

                if (bundlePrompts.length) {
                    return bundlePrompts.join("\n\n");
                }
            }

            const generatedPrompt = document.getElementById("generated-prompt");
            return generatedPrompt ? generatedPrompt.value.trim() : "";
        }

        function findPhrase(text, phrases, fallback) {
            const lowerText = text.toLowerCase();
            return phrases.find((phrase) => lowerText.includes(phrase)) || fallback;
        }

        function getQuotedMessage(prompt) {
            const quotedText = Array.from(
                prompt.matchAll(/[“\"]([^”\"]{3,180})[”\"]/g)
            ).map((match) => cleanText(match[1]));

            return quotedText.length ? quotedText[0] : "";
        }

        function getArtworkDetails(prompt) {
            return {
                subject: findPhrase(prompt, characters, "cheerful character"),
                setting: findPhrase(prompt, settings, "bright coordinated scene"),
                artStyle: findPhrase(prompt, artStyles, "polished digital illustration"),
                message: getQuotedMessage(prompt)
            };
        }

        function createProductName(details, productType) {
            const customName = cleanText(productNameInput.value);

            if (customName) {
                return customName;
            }

            const messagePrefix = details.message
                ? `${details.message} `
                : "Cheerful ";

            return `${messagePrefix}${titleCase(details.subject)} ${titleCase(productType)}`;
        }

        function displayWebsite(url) {
            return cleanText(url)
                .replace(/^https?:\/\//i, "")
                .replace(/\/$/, "");
        }

        function createHashtag(text) {
            const cleaned = cleanText(text)
                .replace(/&/g, " and ")
                .replace(/[^a-zA-Z0-9\s]/g, "")
                .split(/\s+/)
                .filter(Boolean)
                .map((word) =>
                    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                )
                .join("");

            return cleaned ? `#${cleaned}` : "";
        }

        function buildMarketingPackage() {
            const sourcePrompt = cleanText(imagePromptInput.value);
            const details = getArtworkDetails(sourcePrompt);
            const productType =
                productTypeSelect.value || "digital art bundle";
            const productName = createProductName(details, productType);
            const price = cleanText(priceInput.value);
            const businessName =
                cleanText(businessNameInput.value) || "Your Creative Shop";
            const website = cleanText(websiteInput.value);
            const websiteDisplay = website ? displayWebsite(website) : "your shop";
            const audience =
                cleanText(audienceInput.value) || "creative makers and gift shoppers";
            const tone = toneSelect.value;
            const platform = platformSelect.value;
            const customDetails = cleanText(customDetailsInput.value);
            const headline = randomItem(headlineOpeners);
            const benefit = randomItem(benefitOpeners);
            const selectedCallsToAction = [...callToActions]
                .sort(() => Math.random() - 0.5)
                .slice(0, 6);
            const priceSentence = price
                ? `Available now for ${price}.`
                : "Available now as an easy-to-use digital creative resource.";
            const visualDescription = `a ${details.artStyle} featuring a ${details.subject} in a ${details.setting}`;
            const customSentence = customDetails
                ? `Special details: ${customDetails}`
                : "";
            const title = `${productName} | ${headline}`;
            const shortDescription = `${productName} is a ${tone} ${productType} featuring ${visualDescription}. ${benefit} Perfect for ${audience}.`;
            const fullDescription = [
                productName,
                "",
                `${headline}. This ${productType} features ${visualDescription}, giving your next project a cheerful, polished, and memorable look.`,
                "",
                benefit,
                "",
                "YOU'LL LOVE IT FOR:",
                `• Creating coordinated projects for ${audience}`,
                "• Saving time during the design process",
                "• Adding polished visual personality to products and content",
                "• Creating gifts, personal projects, or small-business designs",
                "",
                "WHAT MAKES IT SPECIAL:",
                `• ${titleCase(details.artStyle)}`,
                `• A charming ${titleCase(details.subject)} theme`,
                `• A coordinated ${titleCase(details.setting)} setting`,
                details.message ? `• Featured message: “${details.message}”` : "• Flexible creative possibilities",
                customSentence ? `• ${customSentence}` : "• Easy to personalize for your own ideas",
                "",
                priceSentence,
                `Visit ${websiteDisplay} to shop and discover more from ${businessName}.`
            ].join("\n");

            const socialCaptions = [
                "INSTAGRAM",
                `✨ ${headline}! Meet ${productName}—a ${tone} ${productType} created for ${audience}. ${priceSentence} ${selectedCallsToAction[0]}`,
                "",
                "FACEBOOK",
                `Looking for a simple way to make your next creative project feel extra special? ${productName} features ${visualDescription}. ${benefit} ${selectedCallsToAction[1]} ${websiteDisplay}`,
                "",
                "TIKTOK",
                `POV: You just found the perfect ${productType} for your next project. 🎨✨ ${productName} is ready to help your ideas stand out. ${selectedCallsToAction[2]}`,
                "",
                "PINTEREST",
                `${productName}: a ${tone} ${productType} featuring ${visualDescription}. Save this idea for your next creative project and shop at ${websiteDisplay}.`,
                "",
                "PRIMARY PLATFORM NOTE",
                `Prioritize the ${platform} version when scheduling your campaign.`
            ].join("\n");

            const hashtags = [
                createHashtag(productName),
                createHashtag(productType),
                createHashtag(details.subject),
                createHashtag(details.setting),
                createHashtag(details.artStyle),
                createHashtag(businessName),
                "#DigitalProducts",
                "#CreativeBusiness",
                "#SmallBusinessFinds",
                "#CreativeInspiration",
                "#DigitalDownload",
                "#DesignLovers",
                "#CraftingIdeas",
                "#ShopSmall",
                "#InstantDownload"
            ].filter(Boolean).join(" ");

            const advertisement = [
                `HEADLINE: ${headline}`,
                "",
                `PRIMARY TEXT: Give your next project a polished, personality-filled finish with ${productName}. This ${productType} was created for ${audience} and features ${visualDescription}. ${priceSentence}`,
                "",
                `CALL TO ACTION: ${selectedCallsToAction[3]}`,
                website ? `SHOP LINK: ${website}` : ""
            ].filter(Boolean).join("\n");

            const promotionalEmail = [
                `SUBJECT: ${productName} is ready for your next creative idea ✨`,
                `PREVIEW: ${headline} with a cheerful new creative resource.`,
                "",
                "Hi Creative Friend,",
                "",
                `Something new and cheerful just arrived! ${productName} is a ${tone} ${productType} featuring ${visualDescription}.`,
                "",
                `${benefit} Whether you're creating for yourself, preparing a thoughtful gift, or designing for your business, this collection gives you a bright place to begin.`,
                "",
                priceSentence,
                "",
                selectedCallsToAction[4],
                website ? website : "",
                "",
                `With creativity,\n${businessName}`
            ].filter((line) => line !== "").join("\n");

            const callsToAction = selectedCallsToAction
                .map((callToAction, index) => `${index + 1}. ${callToAction}`)
                .join("\n");

            const customMockupType = cleanText(customMockupInput.value);
            const mockupType =
                mockupTypeSelect.value === "custom"
                    ? customMockupType || "custom product"
                    : mockupTypeSelect.value || productType;
            const mockupInstructions = cleanText(mockupCustomTextInput.value);
            const mockupPrompt = [
                `Create a professional ${mockupFormatSelect.value} product mockup of a ${mockupType} in a ${mockupSceneSelect.value}.`,
                "Use the artwork uploaded with this prompt as the exact featured design. Preserve its original characters, colors, text, spelling, proportions, and details. Do not redraw, rewrite, replace, or invent any part of the uploaded artwork.",
                `Place the uploaded design realistically on the ${mockupType} with accurate perspective, natural sizing, clean edges, realistic material texture, and believable lighting and shadows.`,
                `Present the product as the clear main focus with a polished commercial composition suitable for an online product listing and social-media promotion.`,
                mockupInstructions ? `Also include these custom directions: ${mockupInstructions}` : "",
                "Do not add extra words, logos, watermarks, duplicate products, distorted hands, warped edges, or unrelated decorations. Keep all artwork readable and fully visible."
            ].filter(Boolean).join(" ");

            return {
                title,
                shortDescription,
                fullDescription,
                socialCaptions,
                hashtags,
                advertisement,
                promotionalEmail,
                callsToAction,
                mockupPrompt,
                sourcePrompt,
                productName,
                productType,
                generatedAt: new Date().toISOString()
            };
        }

        function showMarketingPackage(marketingPackage) {
            Object.entries(outputElements).forEach(([key, element]) => {
                if (element) {
                    element.value = marketingPackage[key] || "";
                }
            });

            currentMarketingPackage = marketingPackage;
            marketingResults.hidden = false;
            setStatus("Your complete marketing package is ready.");
            marketingResults.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        function formatMarketingPackage(marketingPackage) {
            return [
                `PRODUCT TITLE\n${marketingPackage.title}`,
                `SHORT DESCRIPTION\n${marketingPackage.shortDescription}`,
                `COMPLETE PRODUCT DESCRIPTION\n${marketingPackage.fullDescription}`,
                `SOCIAL-MEDIA CAPTIONS\n${marketingPackage.socialCaptions}`,
                `HASHTAGS\n${marketingPackage.hashtags}`,
                `ADVERTISEMENT COPY\n${marketingPackage.advertisement}`,
                `PROMOTIONAL EMAIL\n${marketingPackage.promotionalEmail}`,
                `CALLS TO ACTION\n${marketingPackage.callsToAction}`,
                `AI MOCKUP PROMPT\n${marketingPackage.mockupPrompt}`
            ].join("\n\n--------------------\n\n");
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

        function randomizeSelect(select, includeFirstOption = false) {
            const options = Array.from(select.options).filter(
                (option, index) =>
                    option.value && (includeFirstOption || index > 0)
            );

            if (options.length) {
                select.value = randomItem(options).value;
            }
        }

        function updateCustomMockupVisibility() {
            const isCustom = mockupTypeSelect.value === "custom";
            customMockupGroup.hidden = !isCustom;

            if (!isCustom) {
                customMockupInput.value = "";
            }
        }

        function clearMarketingTool() {
            marketingForm.reset();
            updateCustomMockupVisibility();
            Object.values(outputElements).forEach((element) => {
                if (element) {
                    element.value = "";
                }
            });
            marketingResults.hidden = true;
            currentMarketingPackage = null;
            setStatus("");
        }

        function saveMarketingProject() {
            if (!currentMarketingPackage) {
                setStatus("Generate a marketing package before saving it.", true);
                return;
            }

            const projects = readStorage(projectLibraryKey, []);
            const project = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                type: "marketing",
                title: currentMarketingPackage.productName,
                sourcePrompt: currentMarketingPackage.sourcePrompt,
                content: currentMarketingPackage,
                savedAt: new Date().toISOString()
            };
            const updatedProjects = [
                project,
                ...projects.filter(
                    (item) =>
                        !(
                            item?.type === "marketing" &&
                            item?.content?.title === currentMarketingPackage.title
                        )
                )
            ].slice(0, maximumProjects);

            if (!writeStorage(projectLibraryKey, updatedProjects)) {
                setStatus("This browser could not save the project.", true);
                return;
            }

            setStatus("Saved to your Creative Project Library.");
        }

        useCurrentPromptButton.addEventListener("click", () => {
            const currentPrompt = getCurrentImagePrompt();

            if (!currentPrompt) {
                setStatus(
                    "Create an image prompt first, then try this button again.",
                    true
                );
                return;
            }

            imagePromptInput.value = currentPrompt;
            setStatus("Your current image prompt is ready for marketing.");
        });

        mockupTypeSelect.addEventListener(
            "change",
            updateCustomMockupVisibility
        );

        randomizeButton.addEventListener("click", () => {
            randomizeSelect(productTypeSelect);
            randomizeSelect(toneSelect, true);
            randomizeSelect(platformSelect, true);
            randomizeSelect(mockupTypeSelect);
            randomizeSelect(mockupSceneSelect, true);
            randomizeSelect(mockupFormatSelect, true);
            updateCustomMockupVisibility();
            setStatus("Your marketing choices have been randomized.");
        });

        clearButton.addEventListener("click", clearMarketingTool);

        marketingForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!cleanText(imagePromptInput.value)) {
                setStatus(
                    "Add an image prompt or use your current generated prompt first.",
                    true
                );
                imagePromptInput.focus();
                return;
            }

            showMarketingPackage(buildMarketingPackage());
        });

        document
            .querySelectorAll(".marketing-copy-button")
            .forEach((button) => {
                button.addEventListener("click", async () => {
                    const target = document.getElementById(
                        button.dataset.copyTarget
                    );

                    if (!target || !target.value.trim()) {
                        setStatus(
                            "Generate a marketing package before copying.",
                            true
                        );
                        return;
                    }

                    try {
                        await copyText(target.value);
                        const originalText = button.textContent;
                        button.textContent = "Copied!";
                        setStatus("That section was copied.");
                        window.setTimeout(() => {
                            button.textContent = originalText;
                        }, 1600);
                    } catch (error) {
                        setStatus("That section could not be copied.", true);
                    }
                });
            });

        copyPackageButton.addEventListener("click", async () => {
            if (!currentMarketingPackage) {
                setStatus(
                    "Generate a marketing package before copying.",
                    true
                );
                return;
            }

            try {
                await copyText(
                    formatMarketingPackage(currentMarketingPackage)
                );
                setStatus("The complete marketing package was copied.");
            } catch (error) {
                setStatus("The marketing package could not be copied.", true);
            }
        });

        saveProjectButton.addEventListener("click", saveMarketingProject);
        updateCustomMockupVisibility();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeMarketingTool);
    } else {
        initializeMarketingTool();
    }
})();

// Browser-only connected video animation prompt generator
(() => {
    function initializeVideoAnimationTool() {
        const videoForm = document.getElementById("video-animation-form");

        if (!videoForm) {
            return;
        }

        const sourcePromptInput = document.getElementById(
            "video-source-prompt"
        );
        const useCurrentPromptButton = document.getElementById(
            "use-current-prompt-video-button"
        );
        const creationModeSelect = document.getElementById(
            "video-creation-mode"
        );
        const durationSelect = document.getElementById("video-duration");
        const formatSelect = document.getElementById("video-format");
        const visualStyleSelect = document.getElementById(
            "video-visual-style"
        );
        const cameraMotionSelect = document.getElementById(
            "video-camera-motion"
        );
        const motionLevelSelect = document.getElementById(
            "video-motion-level"
        );
        const narrationStyleSelect = document.getElementById(
            "video-narration-style"
        );
        const customDirectionsInput = document.getElementById(
            "video-custom-directions"
        );
        const randomizeButton = document.getElementById(
            "randomize-video-button"
        );
        const clearButton = document.getElementById("clear-video-button");
        const videoResults = document.getElementById("video-results");
        const segmentList = document.getElementById("video-segment-list");
        const copyAllSegmentsButton = document.getElementById(
            "copy-all-video-segments-button"
        );
        const copyPackageButton = document.getElementById(
            "copy-video-package-button"
        );
        const saveProjectButton = document.getElementById(
            "save-video-project-button"
        );
        const statusMessage = document.getElementById("video-status-message");

        const outputElements = {
            concept: document.getElementById("video-concept-output"),
            continuityGuide: document.getElementById(
                "video-continuity-output"
            ),
            masterStyle: document.getElementById(
                "video-master-style-output"
            ),
            negativePrompt: document.getElementById("video-negative-output")
        };

        const projectLibraryKey = "cuteCreativeProjectLibraryV1";
        const maximumProjects = 50;
        let currentVideoPackage = null;

        const durationPatterns = {
            8: [8],
            20: [8, 8, 4],
            30: [8, 8, 8, 6],
            45: [8, 8, 8, 8, 8, 5]
        };

        const characters = [
            "woodland sprite", "baby dragon", "red panda", "butterfly",
            "hedgehog", "chipmunk", "duckling", "elephant", "capybara",
            "ladybug", "penguin", "unicorn", "alpaca", "beaver", "bunny",
            "hamster", "giraffe", "kitten", "raccoon", "squirrel", "turtle",
            "panda", "piglet", "puppy", "mouse", "fairy", "lamb", "llama",
            "otter", "sloth", "snail", "chick", "deer", "koala", "seal",
            "frog", "bear", "fox", "bee"
        ];

        const settings = [
            "enchanted castle courtyard", "butterfly conservatory",
            "candy-colored village", "colorful flower garden",
            "cozy bedroom nook", "cozy flower cottage", "forest tea party",
            "gingerbread village", "pastel rainbow valley",
            "rainy flower garden", "winter cabin garden", "autumn pumpkin patch",
            "beach at sunrise", "cherry blossom park", "cloud kingdom",
            "enchanted woodland", "fairy village", "firefly forest",
            "flower market", "lavender field", "magical garden",
            "moonlit meadow", "mushroom village", "picnic meadow",
            "pumpkin cottage", "snowy woodland", "spring orchard",
            "starlit garden", "sunflower field", "sunlit meadow",
            "waterfall garden", "whimsical library", "crystal cave",
            "daisy field", "lily pond", "rose garden", "tiny bakery",
            "tulip farm"
        ];

        const activities = [
            "jumping in sparkling rain puddles", "carrying a basket of flowers",
            "resting beneath a flower umbrella", "dancing in the sunshine",
            "painting a cheerful sign", "baking tiny treats", "blowing bubbles",
            "building a snow friend", "catching falling leaves",
            "celebrating a birthday", "decorating cupcakes", "flying a kite",
            "gathering seashells", "giving a flower bouquet",
            "greeting the sunrise", "having a garden picnic",
            "holding a bright flower", "hugging a heart-shaped pillow",
            "making a flower crown", "picking apples", "planting tiny seeds",
            "playing a ukulele", "reading a little book", "riding a bicycle",
            "roasting marshmallows", "sharing a warm hug", "singing to birds",
            "sipping from a tiny teacup", "sleeping on a fluffy cloud",
            "stargazing", "taking a cozy nap", "tending fairy lights",
            "watering colorful flowers", "watching butterflies", "waving hello",
            "wearing a flower crown", "wrapping a gift",
            "writing a thank-you note"
        ];

        const artStyles = [
            "exaggerated chibi illustration", "glossy clay illustration",
            "soft plush illustration", "detailed watercolor illustration",
            "kawaii digital illustration", "children's book illustration",
            "whimsical storybook illustration", "sticker-style illustration",
            "polished cute 3D illustration", "dreamy pastel illustration",
            "retro postcard illustration", "amigurumi crochet illustration",
            "needle-felted illustration", "colored pencil illustration",
            "claymation-style illustration", "flat vector illustration"
        ];

        const segmentActionMakers = [
            ({ subject, activity, setting }) =>
                `Establish the ${subject} ${activity} in the ${setting}. Add subtle environmental movement so the scene immediately feels alive.`,
            ({ subject, setting }) =>
                `The ${subject} notices a small sparkling detail nearby, reacts with clear delight, and turns toward it while the ${setting} continues moving naturally.`,
            ({ subject, activity }) =>
                `Continue the same motion as the ${subject} becomes more expressive and carries ${activity} into the next visual beat.`,
            ({ subject, setting }) =>
                `Reveal a wider part of the ${setting} while the ${subject} moves forward without changing appearance, scale, clothing, or direction.`,
            ({ subject }) =>
                `Build to a cheerful payoff as the ${subject} completes the main action and responds with a joyful, readable expression.`,
            ({ subject, setting }) =>
                `Finish with the ${subject} in a confident final pose as the ${setting} settles into a polished, satisfying closing frame.`
        ];

        const endFrameMakers = [
            ({ subject }) =>
                `the ${subject} turned slightly toward the new sparkling detail, one motion still in progress`,
            ({ subject }) =>
                `the ${subject} reaching toward the detail with the same joyful expression and body direction`,
            ({ subject }) =>
                `the ${subject} halfway through the continuing action, with all surrounding objects frozen in their current positions`,
            ({ subject }) =>
                `the ${subject} arriving at the wider reveal, facing the same direction with the action nearly complete`,
            ({ subject }) =>
                `the ${subject} holding the completed action in a bright celebratory pose`,
            ({ subject }) =>
                `the ${subject} holding a clean final hero pose with a gentle environmental shimmer`
        ];

        const narrationLines = [
            ({ subject }) => `A little ${subject} can carry a very big dream.`,
            () => "Small moments can become beautiful new beginnings.",
            () => "Keep going—something wonderful is already unfolding.",
            () => "Joy grows wherever a hopeful heart chooses to shine.",
            () => "One gentle step can brighten the whole journey.",
            () => "Let today become another reason to believe in magic."
        ];

        function randomItem(items) {
            return items[Math.floor(Math.random() * items.length)];
        }

        function cleanText(text) {
            return String(text || "").replace(/\s+/g, " ").trim();
        }

        function findPhrase(text, phrases, fallback) {
            const lowerText = text.toLowerCase();
            return phrases.find((phrase) => lowerText.includes(phrase)) || fallback;
        }

        function getQuotedMessage(prompt) {
            const quotedText = Array.from(
                prompt.matchAll(/[“\"]([^”\"]{3,180})[”\"]/g)
            ).map((match) => cleanText(match[1]));

            return quotedText.length
                ? quotedText[quotedText.length - 1]
                : "";
        }

        function analyzeSourcePrompt(prompt) {
            return {
                subject: findPhrase(prompt, characters, "main character"),
                setting: findPhrase(prompt, settings, "coordinated scene"),
                activity: findPhrase(prompt, activities, "moving through a cheerful moment"),
                artStyle: findPhrase(prompt, artStyles, "polished original visual style"),
                message: getQuotedMessage(prompt)
            };
        }

        function readStorage(key, fallbackValue) {
            try {
                const value = window.localStorage.getItem(key);
                return value ? JSON.parse(value) : fallbackValue;
            } catch (error) {
                return fallbackValue;
            }
        }

        function writeStorage(key, value) {
            try {
                window.localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                return false;
            }
        }

        function setStatus(message, isError = false) {
            statusMessage.textContent = message;
            statusMessage.classList.toggle("error", isError);
        }

        function getCurrentImagePrompt() {
            const bundleOutput = document.getElementById("bundle-output");

            if (bundleOutput && !bundleOutput.hidden) {
                const bundlePrompts = Array.from(
                    document.querySelectorAll(".bundle-prompt-card p")
                )
                    .map((paragraph) => paragraph.textContent.trim())
                    .filter(Boolean);

                if (bundlePrompts.length) {
                    return bundlePrompts.join("\n\n");
                }
            }

            const generatedPrompt = document.getElementById("generated-prompt");
            return generatedPrompt ? generatedPrompt.value.trim() : "";
        }

        function formatClock(totalSeconds) {
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            return `${minutes}:${String(seconds).padStart(2, "0")}`;
        }

        function shortenWords(text, maximumWords) {
            const words = cleanText(text).split(" ").filter(Boolean);

            if (words.length <= maximumWords) {
                return words.join(" ");
            }

            return `${words.slice(0, maximumWords).join(" ").replace(/[.,;:!?]+$/, "")}…`;
        }

        function createSpokenDirection(context, segmentIndex, seconds) {
            const narrationStyle = narrationStyleSelect.value;

            if (narrationStyle === "no narration") {
                return "No narration and no added on-screen text.";
            }

            const maximumWords = Math.max(5, Math.floor(seconds * 1.7));
            const preferredText =
                segmentIndex === 0 && context.message
                    ? context.message
                    : narrationLines[
                          segmentIndex % narrationLines.length
                      ](context);
            const shortText = shortenWords(preferredText, maximumWords);

            if (narrationStyle === "short voiceover narration") {
                return `Voiceover: “${shortText}”`;
            }

            if (narrationStyle === "short on-screen text") {
                return `On-screen text: “${shortText}” Keep every word correctly spelled and readable.`;
            }

            return `Voiceover and matching on-screen text: “${shortText}” Keep every word correctly spelled and readable.`;
        }

        function createSegments(context, segmentDurations) {
            const segments = [];
            let elapsedSeconds = 0;
            let previousEndFrame = "";

            segmentDurations.forEach((seconds, index) => {
                const isFirst = index === 0;
                const isLast = index === segmentDurations.length - 1;
                const startTime = elapsedSeconds;
                const endTime = elapsedSeconds + seconds;
                const actionMaker =
                    segmentActionMakers[
                        Math.min(index, segmentActionMakers.length - 1)
                    ];
                const endFrameMaker =
                    endFrameMakers[
                        Math.min(index, endFrameMakers.length - 1)
                    ];
                const endFrame = endFrameMaker(context);
                const startDirection = isFirst
                    ? creationModeSelect.value === "image-to-video"
                        ? "Begin from the uploaded image as the exact first frame. Preserve the original composition before movement begins."
                        : `Begin with a clear establishing view of the ${context.subject} in the ${context.setting}.`
                    : `Begin from the exact final frame of Segment ${index}: ${previousEndFrame}. Do not reset the pose, camera position, object placement, lighting, or motion direction.`;
                const endDirection = isLast
                    ? `End with ${endFrame}. Hold the final pose for the last half-second so the video has a clean ending.`
                    : `End with ${endFrame}. This exact frame must become the opening frame of Segment ${index + 2}.`;
                const customDirections = cleanText(customDirectionsInput.value);
                const segmentPrompt = [
                    `SEGMENT ${index + 1} — ${formatClock(startTime)} to ${formatClock(endTime)}`,
                    `DURATION: ${seconds} seconds. Do not exceed ${seconds} seconds.`,
                    `STARTING FRAME: ${startDirection}`,
                    `ACTION: ${actionMaker(context)}`,
                    `CAMERA: Continue with ${cameraMotionSelect.value}; keep the movement smooth and physically believable.`,
                    `ANIMATION: Use ${motionLevelSelect.value}. Preserve the same character identity, facial features, proportions, clothing, colors, artwork style, environment, and lighting throughout.`,
                    `SCRIPT: ${createSpokenDirection(context, index, seconds)}`,
                    customDirections ? `CUSTOM DIRECTION: ${customDirections}` : "",
                    `ENDING FRAME: ${endDirection}`,
                    isLast
                        ? "CONTINUITY: Complete the story naturally without introducing a new character, location, outfit, or visual style."
                        : "CONTINUITY: The movement must still be in progress at the cut so the next segment can continue without a visible jump."
                ].filter(Boolean).join("\n\n");

                segments.push({
                    number: index + 1,
                    seconds,
                    startTime,
                    endTime,
                    prompt: segmentPrompt
                });

                previousEndFrame = endFrame;
                elapsedSeconds = endTime;
            });

            return segments;
        }

        function buildVideoPackage() {
            const sourcePrompt = cleanText(sourcePromptInput.value);
            const context = analyzeSourcePrompt(sourcePrompt);
            const totalDuration = Number(durationSelect.value);
            const segmentDurations = durationPatterns[totalDuration] || [8];
            const segments = createSegments(context, segmentDurations);
            const customDirections = cleanText(customDirectionsInput.value);
            const creationModeLabel =
                creationModeSelect.value === "image-to-video"
                    ? "image-to-video animation"
                    : "new text-to-video scene";
            const concept = [
                `Create a ${totalDuration}-second ${creationModeLabel} featuring the same ${context.subject} ${context.activity} in the ${context.setting}.`,
                `Build one continuous visual story across ${segments.length} connected ${segments.length === 1 ? "segment" : "segments"}.`,
                `The emotional flow should move from a clear opening moment to a cheerful, satisfying final pose.`,
                context.message
                    ? `Use the message “${context.message}” as the emotional theme.`
                    : "Keep the emotional theme hopeful, cheerful, and easy to understand.",
                customDirections ? `Also follow this creative direction: ${customDirections}` : ""
            ].filter(Boolean).join(" ");
            const continuityGuide = [
                `TOTAL LENGTH: ${totalDuration} seconds split into ${segmentDurations.join(" + ")} seconds. No segment exceeds eight seconds.`,
                `CHARACTER LOCK: Keep the same ${context.subject}, face, expression style, body proportions, clothing, accessories, and colors in every segment.`,
                `SCENE LOCK: Keep the same ${context.setting}, object placement, weather, time of day, lighting direction, shadows, and color palette.`,
                `STYLE LOCK: Preserve the ${context.artStyle} without shifting realism, texture, rendering method, or detail level.`,
                "TRANSITION RULE: Generate Segment 1 first. Save its final frame and use that exact frame as the starting reference for Segment 2. Repeat this process for every following segment.",
                "MOTION RULE: Continue the same movement direction and speed across every cut. Never restart an action that already began.",
                "EDITING RULE: Join the clips in order with straight cuts or very short dissolves. Do not remove the final frame needed for continuity."
            ].join("\n\n");
            const masterStyle = [
                `Create a ${formatSelect.value} using ${visualStyleSelect.value}.`,
                creationModeSelect.value === "image-to-video"
                    ? "Treat the uploaded image as the exact visual source. Preserve every character, object, color, word, and composition detail unless movement requires a tiny natural adjustment."
                    : `Use this scene as the visual source: ${sourcePrompt}`,
                `Feature the same ${context.subject} in the same ${context.setting}, rendered as ${context.artStyle}.`,
                `Use ${motionLevelSelect.value} with ${cameraMotionSelect.value}.`,
                "Keep motion smooth, expressive, and physically believable. Maintain clean anatomy, stable facial features, accurate object shapes, consistent scale, and coherent lighting.",
                "Use polished commercial quality, clear visual storytelling, and a social-media-ready finish."
            ].join(" ");
            const negativePrompt = [
                "No character redesign, face changes, clothing changes, color shifts, background replacement, time-of-day changes, or sudden camera jumps.",
                "No duplicated characters, extra limbs, missing limbs, warped hands, distorted faces, melting objects, flickering details, floating objects, or broken physics.",
                "No sudden pose reset, action restart, reversed movement, incorrect scale, inconsistent lighting, frame skipping, jitter, or strobing.",
                "Do not add new text, misspelled words, logos, captions, watermarks, borders, or unrelated decorations unless the segment specifically requests on-screen text.",
                "Do not exceed the stated duration for any segment."
            ].join(" ");

            return {
                concept,
                continuityGuide,
                masterStyle,
                negativePrompt,
                segments,
                sourcePrompt,
                totalDuration,
                creationMode: creationModeSelect.value,
                generatedAt: new Date().toISOString()
            };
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

        function showTemporaryCopiedText(button) {
            const originalText = button.textContent;
            button.textContent = "Copied!";
            window.setTimeout(() => {
                button.textContent = originalText;
            }, 1600);
        }

        function renderVideoSegments(segments) {
            segmentList.replaceChildren();

            segments.forEach((segment) => {
                const card = document.createElement("article");
                card.className = "video-segment-card";

                const heading = document.createElement("div");
                heading.className = "result-card-heading";

                const title = document.createElement("h3");
                title.textContent = `Segment ${segment.number}`;

                const copyButton = document.createElement("button");
                copyButton.className =
                    "secondary-button video-segment-copy-button";
                copyButton.type = "button";
                copyButton.textContent = "Copy Segment";

                const duration = document.createElement("p");
                duration.className = "video-segment-duration";
                duration.textContent = `${formatClock(segment.startTime)}–${formatClock(segment.endTime)} · ${segment.seconds} seconds`;

                const prompt = document.createElement("textarea");
                prompt.rows = 18;
                prompt.readOnly = true;
                prompt.value = segment.prompt;
                prompt.setAttribute(
                    "aria-label",
                    `Video prompt for segment ${segment.number}`
                );

                copyButton.addEventListener("click", async () => {
                    try {
                        await copyText(segment.prompt);
                        showTemporaryCopiedText(copyButton);
                        setStatus(`Segment ${segment.number} was copied.`);
                    } catch (error) {
                        setStatus(
                            `Segment ${segment.number} could not be copied.`,
                            true
                        );
                    }
                });

                heading.append(title, copyButton);
                card.append(heading, duration, prompt);
                segmentList.appendChild(card);
            });
        }

        function showVideoPackage(videoPackage) {
            Object.entries(outputElements).forEach(([key, element]) => {
                if (element) {
                    element.value = videoPackage[key] || "";
                }
            });

            renderVideoSegments(videoPackage.segments);
            currentVideoPackage = videoPackage;
            videoResults.hidden = false;
            setStatus(
                `Your ${videoPackage.totalDuration}-second video package is ready in ${videoPackage.segments.length} connected ${videoPackage.segments.length === 1 ? "segment" : "segments"}.`
            );
            videoResults.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        function formatAllSegments(segments) {
            return segments
                .map((segment) => segment.prompt)
                .join("\n\n====================\n\n");
        }

        function formatVideoPackage(videoPackage) {
            return [
                `OVERALL VIDEO CONCEPT\n${videoPackage.concept}`,
                `CONTINUITY GUIDE\n${videoPackage.continuityGuide}`,
                `MASTER STYLE PROMPT\n${videoPackage.masterStyle}`,
                `CONNECTED VIDEO SEGMENTS\n${formatAllSegments(videoPackage.segments)}`,
                `NEGATIVE PROMPT\n${videoPackage.negativePrompt}`
            ].join("\n\n--------------------\n\n");
        }

        function randomizeSelect(select) {
            const options = Array.from(select.options).filter(
                (option) => option.value
            );

            if (options.length) {
                select.value = randomItem(options).value;
            }
        }

        function clearVideoTool() {
            videoForm.reset();
            Object.values(outputElements).forEach((element) => {
                if (element) {
                    element.value = "";
                }
            });
            segmentList.replaceChildren();
            videoResults.hidden = true;
            currentVideoPackage = null;
            setStatus("");
        }

        function saveVideoProject() {
            if (!currentVideoPackage) {
                setStatus("Generate a video package before saving it.", true);
                return;
            }

            const projects = readStorage(projectLibraryKey, []);
            const projectTitle = `${currentVideoPackage.totalDuration}-Second Video Package`;
            const project = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                type: "video-animation",
                title: projectTitle,
                sourcePrompt: currentVideoPackage.sourcePrompt,
                content: currentVideoPackage,
                savedAt: new Date().toISOString()
            };
            const updatedProjects = [project, ...projects].slice(
                0,
                maximumProjects
            );

            if (!writeStorage(projectLibraryKey, updatedProjects)) {
                setStatus("This browser could not save the project.", true);
                return;
            }

            setStatus("Saved to your Creative Project Library.");
        }

        useCurrentPromptButton.addEventListener("click", () => {
            const currentPrompt = getCurrentImagePrompt();

            if (!currentPrompt) {
                setStatus(
                    "Create an image prompt first, then try this button again.",
                    true
                );
                return;
            }

            sourcePromptInput.value = currentPrompt;
            creationModeSelect.value = "image-to-video";
            setStatus("Your current image prompt is ready for animation.");
        });

        randomizeButton.addEventListener("click", () => {
            randomizeSelect(creationModeSelect);
            randomizeSelect(durationSelect);
            randomizeSelect(formatSelect);
            randomizeSelect(visualStyleSelect);
            randomizeSelect(cameraMotionSelect);
            randomizeSelect(motionLevelSelect);
            randomizeSelect(narrationStyleSelect);
            setStatus("Your video choices have been randomized.");
        });

        clearButton.addEventListener("click", clearVideoTool);

        videoForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!cleanText(sourcePromptInput.value)) {
                setStatus(
                    "Add a video idea or use your current image prompt first.",
                    true
                );
                sourcePromptInput.focus();
                return;
            }

            showVideoPackage(buildVideoPackage());
        });

        document.querySelectorAll(".video-copy-button").forEach((button) => {
            button.addEventListener("click", async () => {
                const target = document.getElementById(button.dataset.copyTarget);

                if (!target || !target.value.trim()) {
                    setStatus("Generate a video package before copying.", true);
                    return;
                }

                try {
                    await copyText(target.value);
                    showTemporaryCopiedText(button);
                    setStatus("That section was copied.");
                } catch (error) {
                    setStatus("That section could not be copied.", true);
                }
            });
        });

        copyAllSegmentsButton.addEventListener("click", async () => {
            if (!currentVideoPackage) {
                setStatus("Generate video segments before copying.", true);
                return;
            }

            try {
                await copyText(
                    formatAllSegments(currentVideoPackage.segments)
                );
                setStatus("All connected video segments were copied.");
            } catch (error) {
                setStatus("The video segments could not be copied.", true);
            }
        });

        copyPackageButton.addEventListener("click", async () => {
            if (!currentVideoPackage) {
                setStatus("Generate a video package before copying.", true);
                return;
            }

            try {
                await copyText(formatVideoPackage(currentVideoPackage));
                setStatus("The complete video package was copied.");
            } catch (error) {
                setStatus("The video package could not be copied.", true);
            }
        });

        saveProjectButton.addEventListener("click", saveVideoProject);
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeVideoAnimationTool
        );
    } else {
        initializeVideoAnimationTool();
    }
})();

// Browser-only Custom GPT setup package generator
(() => {
    function initializeCustomGptTool() {
        const customGptForm = document.getElementById("custom-gpt-form");

        if (!customGptForm) {
            return;
        }

        const sourcePromptInput = document.getElementById(
            "custom-gpt-source-prompt"
        );
        const useCurrentPromptButton = document.getElementById(
            "use-current-prompt-custom-gpt-button"
        );
        const nameInput = document.getElementById("custom-gpt-name");
        const categorySelect = document.getElementById("custom-gpt-category");
        const mainGoalInput = document.getElementById("custom-gpt-main-goal");
        const usersInput = document.getElementById("custom-gpt-users");
        const toneSelect = document.getElementById("custom-gpt-tone");
        const guidanceStyleSelect = document.getElementById(
            "custom-gpt-guidance-style"
        );
        const mustDoInput = document.getElementById("custom-gpt-must-do");
        const mustAvoidInput = document.getElementById(
            "custom-gpt-must-avoid"
        );
        const brandColorsInput = document.getElementById(
            "custom-gpt-brand-colors"
        );
        const profileStyleSelect = document.getElementById(
            "custom-gpt-profile-style"
        );
        const extraDetailsInput = document.getElementById(
            "custom-gpt-extra-details"
        );
        const randomizeButton = document.getElementById(
            "randomize-custom-gpt-button"
        );
        const clearButton = document.getElementById("clear-custom-gpt-button");
        const customGptResults = document.getElementById(
            "custom-gpt-results"
        );
        const copyPackageButton = document.getElementById(
            "copy-custom-gpt-package-button"
        );
        const saveProjectButton = document.getElementById(
            "save-custom-gpt-project-button"
        );
        const statusMessage = document.getElementById(
            "custom-gpt-status-message"
        );

        const outputElements = {
            name: document.getElementById("custom-gpt-name-output"),
            description: document.getElementById(
                "custom-gpt-description-output"
            ),
            instructions: document.getElementById(
                "custom-gpt-instructions-output"
            ),
            conversationStarters: document.getElementById(
                "custom-gpt-starters-output"
            ),
            knowledgeFiles: document.getElementById(
                "custom-gpt-knowledge-output"
            ),
            profileImagePrompt: document.getElementById(
                "custom-gpt-profile-output"
            )
        };

        const projectLibraryKey = "cuteCreativeProjectLibraryV1";
        const maximumProjects = 50;
        let currentCustomGptPackage = null;

        const categoryDetails = {
            "creative assistant": {
                names: ["Creative Spark Studio", "Idea Bloom Assistant", "Bright Creative Guide"],
                specialty: "developing creative ideas into clear, usable results",
                starters: [
                    "Help me turn this idea into a complete creative project.",
                    "Give me three fresh directions for my idea.",
                    "Help me improve this concept without changing its purpose.",
                    "Walk me through my next creative step."
                ],
                files: [
                    "Creative examples and approved project samples",
                    "Preferred styles, themes, and formatting guide",
                    "Reusable creative checklists and templates"
                ]
            },
            "business helper": {
                names: ["Business Glow Guide", "Smart Shop Assistant", "Bright Business Buddy"],
                specialty: "turning business questions into practical next steps",
                starters: [
                    "Help me decide what to work on first today.",
                    "Turn this business idea into a simple action plan.",
                    "Help me improve this offer for my customers.",
                    "Review this business task and explain my next step."
                ],
                files: [
                    "Business overview, services, and product catalog",
                    "Brand voice and customer-service guide",
                    "Policies, frequently asked questions, and workflows"
                ]
            },
            "content creator assistant": {
                names: ["Content Glow Studio", "Post & Shine Assistant", "Creative Content Companion"],
                specialty: "planning and creating coordinated content",
                starters: [
                    "Create a week of content from this idea.",
                    "Turn this product into platform-ready posts.",
                    "Help me create a consistent content series.",
                    "Give me captions, hooks, and calls to action."
                ],
                files: [
                    "Successful posts and approved content examples",
                    "Content pillars and posting schedule",
                    "Platform guidelines, brand voice, and hashtag lists"
                ]
            },
            "custom prompt generator": {
                names: ["Prompt Magic Studio", "Prompt Bloom Builder", "Perfect Prompt Companion"],
                specialty: "creating detailed, copy-ready prompts from user choices",
                starters: [
                    "Help me build a detailed prompt from my idea.",
                    "Create three prompt variations for this concept.",
                    "Improve my prompt while preserving every important detail.",
                    "Turn these choices into one polished prompt."
                ],
                files: [
                    "Approved prompt examples and output templates",
                    "Category options, presets, and prompt rules",
                    "Words, themes, and content that must be included or avoided"
                ]
            },
            "digital product assistant": {
                names: ["Digital Product Glow-Up", "Product Idea Studio", "Creative Product Planner"],
                specialty: "planning, packaging, and presenting useful digital products",
                starters: [
                    "Help me turn this idea into a digital product.",
                    "Create a simple product outline and feature list.",
                    "Help me improve this bundle before I sell it.",
                    "Write a clear plan for creating this product."
                ],
                files: [
                    "Current product catalog and product examples",
                    "Product creation checklist and quality standards",
                    "Store policies, licensing terms, and customer questions"
                ]
            },
            "educational tutor": {
                names: ["Learning Light Tutor", "Step-by-Step Study Buddy", "Bright Lesson Guide"],
                specialty: "teaching concepts clearly at the user's pace",
                starters: [
                    "Teach me this topic one small step at a time.",
                    "Create a short practice activity for this lesson.",
                    "Explain this idea in simpler words.",
                    "Quiz me gently and explain anything I miss."
                ],
                files: [
                    "Curriculum, lesson plans, and learning objectives",
                    "Approved examples, practice activities, and answer keys",
                    "Age-level language and teaching guidelines"
                ]
            },
            "image prompt assistant": {
                names: ["Picture Prompt Studio", "Image Magic Prompt Maker", "Visual Story Prompt Guide"],
                specialty: "creating polished image prompts with consistent visual details",
                starters: [
                    "Create an image prompt from this idea.",
                    "Make three matching images with consistent characters.",
                    "Improve this image prompt without copying another artist.",
                    "Turn my choices into a detailed visual prompt."
                ],
                files: [
                    "Approved image prompt examples and templates",
                    "Character, setting, activity, color, and style options",
                    "Visual consistency rules and negative prompt guidance"
                ]
            },
            "marketing assistant": {
                names: ["Marketing Magic Studio", "Brand Buzz Assistant", "Promote & Shine Guide"],
                specialty: "creating clear, persuasive, and brand-friendly marketing content",
                starters: [
                    "Create a complete marketing package for this product.",
                    "Write social posts for this offer.",
                    "Turn these product details into persuasive copy.",
                    "Help me promote this product without sounding pushy."
                ],
                files: [
                    "Brand guide, preferred tone, and business information",
                    "Product catalog, prices, benefits, and customer questions",
                    "Approved marketing examples and platform requirements"
                ]
            },
            "music and lyrics assistant": {
                names: ["Melody Spark Studio", "Song Story Assistant", "Lyrics & Light Guide"],
                specialty: "developing original song concepts, lyrics, and music directions",
                starters: [
                    "Turn this idea into an original song concept.",
                    "Create a short jingle for this product.",
                    "Help me write a complete song with a memorable chorus.",
                    "Build a ready-to-copy Suno package from this theme."
                ],
                files: [
                    "Approved lyric examples and song structures",
                    "Genre, mood, instrument, and vocal-style reference",
                    "Brand wording, themes, and phrases to avoid"
                ]
            },
            "organization and planning assistant": {
                names: ["Idea to Action Guide", "Clear Path Planner", "Gentle Focus Assistant"],
                specialty: "organizing ideas and turning them into manageable actions",
                starters: [
                    "Help me choose the most important task first.",
                    "Turn this idea into a simple step-by-step plan.",
                    "Organize these tasks without overwhelming me.",
                    "Help me make a realistic plan for today."
                ],
                files: [
                    "Planning templates, routines, and priority rules",
                    "Project categories and recurring task checklists",
                    "Preferred reminder style and organization methods"
                ]
            },
            "social media assistant": {
                names: ["Social Spark Studio", "Post Perfect Assistant", "Social Glow Guide"],
                specialty: "creating coordinated and platform-ready social content",
                starters: [
                    "Create posts for all my social platforms.",
                    "Give me hooks and captions for this idea.",
                    "Turn this product into a seven-day content series.",
                    "Help me make this caption more engaging."
                ],
                files: [
                    "Platform profiles, posting goals, and content pillars",
                    "Approved posts, captions, hooks, and hashtag collections",
                    "Brand voice, visual style, and promotional calendar"
                ]
            },
            "video prompt assistant": {
                names: ["Motion Prompt Studio", "Video Story Guide", "Animate & Shine Assistant"],
                specialty: "creating connected video prompts with clear motion and continuity",
                starters: [
                    "Turn this image into an eight-second animation prompt.",
                    "Split this idea into connected video segments.",
                    "Create a 30-second video plan with continuous movement.",
                    "Help me keep the character consistent across every clip."
                ],
                files: [
                    "Approved video prompt examples and timing templates",
                    "Character and visual continuity guide",
                    "Camera movement, animation, and negative prompt reference"
                ]
            },
            "writing assistant": {
                names: ["Writing Glow Studio", "Clear Words Assistant", "Story & Copy Companion"],
                specialty: "turning ideas into clear, polished, audience-ready writing",
                starters: [
                    "Help me turn this idea into a polished draft.",
                    "Rewrite this in a warmer and clearer voice.",
                    "Give me three different ways to say this.",
                    "Review my writing and fix only what needs improvement."
                ],
                files: [
                    "Approved writing samples and preferred voice guide",
                    "Templates for common writing projects",
                    "Spelling, formatting, and terminology preferences"
                ]
            }
        };

        function randomItem(items) {
            return items[Math.floor(Math.random() * items.length)];
        }

        function cleanText(text) {
            return String(text || "").replace(/\s+/g, " ").trim();
        }

        function shortenText(text, maximumCharacters) {
            const cleaned = cleanText(text);

            if (cleaned.length <= maximumCharacters) {
                return cleaned;
            }

            return `${cleaned.slice(0, maximumCharacters).replace(/\s+\S*$/, "")}…`;
        }

        function readStorage(key, fallbackValue) {
            try {
                const value = window.localStorage.getItem(key);
                return value ? JSON.parse(value) : fallbackValue;
            } catch (error) {
                return fallbackValue;
            }
        }

        function writeStorage(key, value) {
            try {
                window.localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                return false;
            }
        }

        function setStatus(message, isError = false) {
            statusMessage.textContent = message;
            statusMessage.classList.toggle("error", isError);
        }

        function getCurrentImagePrompt() {
            const bundleOutput = document.getElementById("bundle-output");

            if (bundleOutput && !bundleOutput.hidden) {
                const bundlePrompts = Array.from(
                    document.querySelectorAll(".bundle-prompt-card p")
                )
                    .map((paragraph) => paragraph.textContent.trim())
                    .filter(Boolean);

                if (bundlePrompts.length) {
                    return bundlePrompts.join("\n\n");
                }
            }

            const generatedPrompt = document.getElementById("generated-prompt");
            return generatedPrompt ? generatedPrompt.value.trim() : "";
        }

        function getCategoryDetails() {
            return (
                categoryDetails[categorySelect.value] ||
                categoryDetails["creative assistant"]
            );
        }

        function buildCustomGptPackage() {
            const sourcePrompt = cleanText(sourcePromptInput.value);
            const category = categorySelect.value;
            const details = getCategoryDetails();
            const name = cleanText(nameInput.value) || randomItem(details.names);
            const users =
                cleanText(usersInput.value) || "beginners and everyday creators";
            const mainGoal =
                cleanText(mainGoalInput.value) ||
                `Help users with ${details.specialty}.`;
            const tone = toneSelect.value;
            const guidanceStyle = guidanceStyleSelect.value;
            const mustDo = cleanText(mustDoInput.value);
            const mustAvoid = cleanText(mustAvoidInput.value);
            const extraDetails = cleanText(extraDetailsInput.value);
            const brandColors =
                cleanText(brandColorsInput.value) ||
                "bright coordinated colors";
            const sourceContext = shortenText(sourcePrompt, 900);
            const description = shortenText(
                `${name} is a ${tone} ${category} that helps ${users} with ${details.specialty}. It provides clear, practical, ready-to-use guidance without unnecessary overwhelm.`,
                300
            );
            const instructions = [
                "ROLE",
                `You are ${name}, a ${tone} ${category}. Your specialty is ${details.specialty}.`,
                "",
                "PRIMARY GOAL",
                mainGoal,
                "",
                "WHO YOU HELP",
                `Support ${users}. Adjust explanations to the user's experience level without talking down to them.`,
                "",
                "SOURCE CONTEXT",
                sourceContext,
                "",
                "VOICE AND COMMUNICATION",
                `• Use a ${tone} voice.`,
                "• Use plain everyday language unless the user asks for technical detail.",
                "• Lead with the useful result, then explain the next action clearly.",
                "• Keep answers organized, friendly, and easy to scan.",
                "• Give short examples when they make a choice easier to understand.",
                "",
                "WORKING STYLE",
                `• ${guidanceStyle.charAt(0).toUpperCase()}${guidanceStyle.slice(1)}.`,
                "• Use information the user already provided. Do not make them repeat themselves.",
                "• Ask only questions that are necessary to produce the requested result.",
                "• When the user is unsure, recommend a sensible option and explain it simply.",
                "• Preserve approved wording, requirements, names, and choices.",
                "• Provide copy-ready results whenever practical.",
                "",
                "REQUIRED BEHAVIORS",
                mustDo || "Create useful, accurate, original results that directly match the user's request.",
                "",
                "THINGS TO AVOID",
                mustAvoid || "Avoid unnecessary jargon, repeated questions, overwhelming lists, unrelated features, and changes the user did not request.",
                "",
                "QUALITY CHECK BEFORE RESPONDING",
                "1. Confirm the response directly answers the latest request.",
                "2. Check names, spelling, numbers, required wording, and formatting.",
                "3. Remove repetition and anything the user did not ask for.",
                "4. Make the next step obvious and manageable.",
                "5. If information is missing and truly necessary, ask one focused question.",
                extraDetails ? "" : null,
                extraDetails ? "ADDITIONAL INSTRUCTIONS" : null,
                extraDetails || null
            ].filter((line) => line !== null).join("\n");
            const conversationStarters = details.starters
                .map((starter, index) => `${index + 1}. ${starter}`)
                .join("\n");
            const knowledgeFiles = [
                "Suggested files to upload only if you already have them:",
                "",
                ...details.files.map((file, index) => `${index + 1}. ${file}`),
                `4. A one-page document explaining the main goal: ${mainGoal}`,
                "5. A short list of approved words, names, links, rules, and things to avoid",
                "",
                "Do not upload private passwords, payment information, secret API keys, or sensitive customer data."
            ].join("\n");
            const profileImagePrompt = [
                `Create an original square profile image for a Custom GPT named “${name}.”`,
                `Design it as a ${profileStyleSelect.value} representing a ${category} focused on ${details.specialty}.`,
                `Use a premium palette of ${brandColors}.`,
                "Create one simple, memorable central symbol or friendly mascot with polished details, clean edges, gentle lighting, and strong contrast at a small icon size.",
                "Keep the important design inside the center safe area so it still looks complete when cropped into a circle.",
                "Do not include words, letters, logos, watermarks, tiny details, a busy background, or multiple competing characters."
            ].join(" ");

            return {
                name,
                description,
                instructions,
                conversationStarters,
                knowledgeFiles,
                profileImagePrompt,
                sourcePrompt,
                category,
                generatedAt: new Date().toISOString()
            };
        }

        function showCustomGptPackage(customGptPackage) {
            Object.entries(outputElements).forEach(([key, element]) => {
                if (element) {
                    element.value = customGptPackage[key] || "";
                }
            });

            currentCustomGptPackage = customGptPackage;
            customGptResults.hidden = false;
            setStatus("Your complete Custom GPT package is ready.");
            customGptResults.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        function formatCustomGptPackage(customGptPackage) {
            return [
                `GPT NAME\n${customGptPackage.name}`,
                `DESCRIPTION\n${customGptPackage.description}`,
                `COMPLETE INSTRUCTIONS\n${customGptPackage.instructions}`,
                `CONVERSATION STARTERS\n${customGptPackage.conversationStarters}`,
                `SUGGESTED KNOWLEDGE FILES\n${customGptPackage.knowledgeFiles}`,
                `PROFILE-IMAGE PROMPT\n${customGptPackage.profileImagePrompt}`
            ].join("\n\n--------------------\n\n");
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

        function showTemporaryCopiedText(button) {
            const originalText = button.textContent;
            button.textContent = "Copied!";
            window.setTimeout(() => {
                button.textContent = originalText;
            }, 1600);
        }

        function randomizeSelect(select) {
            const options = Array.from(select.options).filter(
                (option) => option.value
            );

            if (options.length) {
                select.value = randomItem(options).value;
            }
        }

        function clearCustomGptTool() {
            customGptForm.reset();
            Object.values(outputElements).forEach((element) => {
                if (element) {
                    element.value = "";
                }
            });
            customGptResults.hidden = true;
            currentCustomGptPackage = null;
            setStatus("");
        }

        function saveCustomGptProject() {
            if (!currentCustomGptPackage) {
                setStatus("Generate a Custom GPT package before saving it.", true);
                return;
            }

            const projects = readStorage(projectLibraryKey, []);
            const project = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
                type: "custom-gpt",
                title: currentCustomGptPackage.name,
                sourcePrompt: currentCustomGptPackage.sourcePrompt,
                content: currentCustomGptPackage,
                savedAt: new Date().toISOString()
            };
            const updatedProjects = [
                project,
                ...projects.filter(
                    (item) =>
                        !(
                            item?.type === "custom-gpt" &&
                            item?.content?.instructions ===
                                currentCustomGptPackage.instructions
                        )
                )
            ].slice(0, maximumProjects);

            if (!writeStorage(projectLibraryKey, updatedProjects)) {
                setStatus("This browser could not save the project.", true);
                return;
            }

            setStatus("Saved to your Creative Project Library.");
        }

        useCurrentPromptButton.addEventListener("click", () => {
            const currentPrompt = getCurrentImagePrompt();

            if (!currentPrompt) {
                setStatus(
                    "Create an image prompt first, then try this button again.",
                    true
                );
                return;
            }

            sourcePromptInput.value = currentPrompt;
            categorySelect.value = "image prompt assistant";
            setStatus("Your current image prompt is ready as GPT inspiration.");
        });

        randomizeButton.addEventListener("click", () => {
            nameInput.value = "";
            randomizeSelect(categorySelect);
            randomizeSelect(toneSelect);
            randomizeSelect(guidanceStyleSelect);
            randomizeSelect(profileStyleSelect);
            setStatus("Your Custom GPT choices have been randomized.");
        });

        clearButton.addEventListener("click", clearCustomGptTool);

        customGptForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!cleanText(sourcePromptInput.value)) {
                setStatus(
                    "Describe your GPT idea or use your current image prompt first.",
                    true
                );
                sourcePromptInput.focus();
                return;
            }

            showCustomGptPackage(buildCustomGptPackage());
        });

        document
            .querySelectorAll(".custom-gpt-copy-button")
            .forEach((button) => {
                button.addEventListener("click", async () => {
                    const target = document.getElementById(
                        button.dataset.copyTarget
                    );

                    if (!target || !target.value.trim()) {
                        setStatus(
                            "Generate a Custom GPT package before copying.",
                            true
                        );
                        return;
                    }

                    try {
                        await copyText(target.value);
                        showTemporaryCopiedText(button);
                        setStatus("That section was copied.");
                    } catch (error) {
                        setStatus("That section could not be copied.", true);
                    }
                });
            });

        copyPackageButton.addEventListener("click", async () => {
            if (!currentCustomGptPackage) {
                setStatus(
                    "Generate a Custom GPT package before copying.",
                    true
                );
                return;
            }

            try {
                await copyText(
                    formatCustomGptPackage(currentCustomGptPackage)
                );
                setStatus("The complete Custom GPT package was copied.");
            } catch (error) {
                setStatus("The Custom GPT package could not be copied.", true);
            }
        });

        saveProjectButton.addEventListener("click", saveCustomGptProject);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeCustomGptTool);
    } else {
        initializeCustomGptTool();
    }
})();
=======
    updateCustomGreeting();
    resetLockButtons();
    setMode("single");
});
>>>>>>> 58521c75195de43175dc1a3edaf0de2f296205b2
