const codeEditor = document.querySelector('#codeEditor');
const outputScreen = document.querySelector('#outputScreen');
const lineNumbers = document.querySelector('#lineNumbers');
const lessonNav = document.querySelector('#lessonNav');
const runButton = document.querySelector('#runButton');
const nextButton = document.querySelector('#nextButton');
const clearButton = document.querySelector('#clearButton');
const resetButton = document.querySelector('#resetButton');
const previewFrame = document.querySelector('#previewFrame');
const progressText = document.querySelector('#progressText');
const progressBar = document.querySelector('#progressBar');
const moduleLabel = document.querySelector('#moduleLabel');
const fileName = document.querySelector('#fileName');
const languageLabel = document.querySelector('#languageLabel');
const taskNumber = document.querySelector('#taskNumber');
const taskType = document.querySelector('#taskType');
const taskTitle = document.querySelector('#taskTitle');
const taskDescription = document.querySelector('#taskDescription');
const taskExample = document.querySelector('#taskExample');
const taskReferenceBlock = document.querySelector('#taskReferenceBlock');
const taskReference = document.querySelector('#taskReference');
const runLabel = document.querySelector('#runLabel');
const imageAsset = 'herta.png';
const startingCode = {
    htmlHeading: '<!doctype html>\n<html>\n  <body>\n    <!-- Add your h1 here -->\n  </body>\n</html>',
    htmlParagraph: '<!doctype html>\n<html>\n  <body>\n    <h1>My website</h1>\n    <!-- Add a paragraph here -->\n  </body>\n</html>',
    htmlImage: '<main>\n  <h1>My gallery</h1>\n  <!-- Add the herta image below -->\n  <!-- Use: herta.png -->\n</main>',
    htmlLink: '<nav>\n  <!-- Add a working link with an href -->\n</nav>',
    htmlComplete: '<header>\n  <h1>Northstar Studio</h1>\n</header>\n<main>\n  <!-- Add a paragraph, the image with alt text, and a working link -->\n</main>',
    cssColor: 'body {\n  /* Set both a background and text color */\n}',
    cssBorder: '.museum-label {\n  /* Add a border and a little visual style */\n}',
    cssSpacing: '.recipe-card {\n  /* Practice margin and padding */\n}',
    cssSelectors: '/* Style an element by id and a group by class */\n',
    cssFlexbox: '.photo-strip {\n  /* Arrange the photos with Flexbox */\n}',
    cssComplete: 'body {\n  background: #fff8ed;\n}\n\n/* Style the .recipe-card shown in the reference */',
    jsVariables: '// Store your site name in a variable\n',
    jsIf: 'const isOpen = true;\n\n// Show a different message depending on the state\n',
    jsLoops: 'const topics = ["HTML", "CSS", "JavaScript"];\n\n// Loop through the topics\n',
    jsFunction: '// Create a function that returns a greeting\n',
    jsProject: 'const button = document.querySelector("#countButton");\nlet clicks = 0;\n\n// Add a click listener that increases clicks and updates the button text\n'
};

const has = (pattern, flags = 'i') => code => new RegExp(pattern, flags).test(code);
const lessons = [
    {
        phase: 'HTML',
        file: 'index.html',
        title: 'Create a heading.',
        description: 'Build the first piece of your website by adding an h1 heading to the page.',
        example: '<h1>Planetarium</h1>',
        code: startingCode.htmlHeading, check: has('<h1(?:\\s[^>]*)?>[\\s\\S]*?<\\/h1>')
    },
    {
        phase: 'HTML',
        file: 'index.html',
        title: 'Create paragraphs.',
        description: 'Add readable content to your page with a paragraph element.',
        example: '<p>Saturn is famous for its bright rings.</p>',
        code: startingCode.htmlParagraph, check: has('<p(?:\\s[^>]*)?>[\\s\\S]*?<\\/p>')
    },
    {
        phase: 'HTML',
        file: 'index.html',
        title: 'Add an image.',
        description: 'The example uses an orchid; adapt its image-and-alt-text pattern using the provided herta.png image so your page shows visual content accessibly.',
        example: '<img src="orchid.jpg" alt="A purple orchid">',
        code: startingCode.htmlImage, check: code => has('<img[^>]+src=["\'][^"\']+["\'][^>]+alt=["\'][^"\']+["\']')(code) && /herta\.png/i.test(code)
    },
    {
        phase: 'HTML',
        file: 'index.html',
        title: 'Create a working link.',
        description: 'Connect your page to another destination with an anchor and a real href.',
        example: '<a href="https://www.nasa.gov">Explore space</a>',
        code: startingCode.htmlLink, check: has('<a[^>]+href=["\']https?://[^"\']+["\'][^>]*>[\\s\\S]*?<\\/a>')
    },
    {
        phase: 'HTML',
        file: 'index.html',
        title: 'Build a complete webpage.',
        description: 'Keep the provided header and heading. In <main>, add one paragraph, the provided image with alt text, and a link with a real URL. The finished page should include a heading, paragraph, image, and working link.',
        example: [
            '<header>',
            '  <h1>Community Garden</h1>',
            '</header>',
            '<main>',
            '  <p>Neighbors grow fresh vegetables together.</p>',
            '  <img src="seedlings.jpg" alt="Young plants in a garden bed">',
            '  <a href="https://example.com/gardening">Learn about gardening</a>',
            '</main>'
        ].join('\n'),
        code: startingCode.htmlComplete, check: code => has('<h1>')(code) && has('<p>')(code) && has('<img[^>]+src=')(code) && has('<a[^>]+href=')(code)
    },
    {
        phase: 'CSS',
        file: 'style.css',
        title: 'Change text and background colors.',
        description: 'Set a background color and a text color to establish your page palette.',
        example: 'body { color: midnightblue; background-color: #e8f4ff; }',
        reference: '<body>\n  <h1 id="planet-title">Solar System</h1>\n  <article class="museum-label">Museum exhibit</article>\n  <div class="photo-strip">...photos...</div>\n  <article class="recipe-card">Recipe details</article>\n</body>',
        code: startingCode.cssColor, check: code => has('background(?:-color)?\\s*:\\s*[^;]+;?')(code) && has('(?<!background-)color\\s*:\\s*[^;]+;?')(code)
    },
    {
        phase: 'CSS',
        file: 'style.css',
        title: 'Add borders and styling.',
        description: 'Give a component a visible border, radius, or shadow so it feels designed.',
        example: '.museum-label { border: 2px solid teal; border-radius: 6px; }',
        reference: '<article class="museum-label">Museum exhibit</article>',
        code: startingCode.cssBorder, check: has('border\\s*:\\s*[^;]+;?')
    },
    {
        phase: 'CSS',
        file: 'style.css',
        title: 'Practice margins and padding.',
        description: 'Use margin and padding to control the space around and inside your elements.',
        example: '.recipe-card { margin: 12px auto; padding: 20px; }',
        reference: '<article class="recipe-card">Recipe details</article>',
        code: startingCode.cssSpacing, check: code => has('margin\\s*:\\s*[^;]+;?')(code) && has('padding\\s*:\\s*[^;]+;?')(code)
    },
    {
        phase: 'CSS',
        file: 'style.css',
        title: 'Use IDs and classes.',
        description: 'Use # with the unique ID and . with a class name. The reference shows the exact ID and classes available in the preview; style the heading and both repeated cards.',
        example: '#id-name { color: navy; }\n.card-name { padding: 12px; }',
        reference: '<h1 id="planet-title">Solar System</h1>\n<article class="moon-card">Europa</article>\n<article class="moon-card">Titan</article>',
        code: startingCode.cssSelectors, check: code => /#[a-z][\w-]*\s*\{/.test(code) && /\.[a-z][\w-]*\s*\{/.test(code)
    },
    {
        phase: 'CSS',
        file: 'style.css',
        title: 'Practice Flexbox.',
        description: 'Use the .photo-strip container shown in the reference. Set it to display: flex to arrange its child photos in a row.',
        example: '.photo-strip { display: flex; gap: 12px; }',
        reference: '<div class="photo-strip">\n  <div class="photo">Mountain photo</div>\n  <div class="photo">Lake photo</div>\n</div>',
        code: startingCode.cssFlexbox, check: has('display\\s*:\\s*flex')
    },
    {
        phase: 'CSS',
        file: 'style.css',
        title: 'Style a complete webpage.',
        description: 'Write a body rule for the page background, text color, font, and spacing. Then style the .recipe-card shown in the reference with padding and a border.',
        example: `.playlist-title { color: #243b2a; font-family: Georgia, serif; }\n.track { background: #eef8ee; padding: 14px; border: 1px solid #8aab8e; }`,
        reference: '<body>\n  <h1 id="planet-title">Solar System</h1>\n  <article class="museum-label">Museum exhibit</article>\n  <div class="photo-strip">...photos...</div>\n  <article class="recipe-card">Recipe details</article>\n</body>',
        code: startingCode.cssComplete, check: code => has('body\\s*\\{')(code) && has('background\\s*:', 'i')(code) && has('(font|color|padding|margin)\\s*:', 'i')(code) && /[.#][a-z][\w-]*\s*\{/.test(code)
    },
    {
        phase: 'JavaScript',
        file: 'script.js',
        title: 'Use variables.',
        description: 'Store information in variables so your website can reuse and update it.',
        example: 'const planetCount = 8;',
        code: startingCode.jsVariables, check: code => /(?:const|let|var)\s+\w+\s*=/.test(code)
    },
    {
        phase: 'JavaScript',
        file: 'script.js',
        title: 'Make decisions with if-statements.',
        description: 'Show different behavior when a condition is true or false.',
        example: 'if (hasTicket) { console.log("Welcome to the concert"); }',
        code: startingCode.jsIf, check: has('if\\s*\\([^)]*\\)\\s*\\{')
    },
    {
        phase: 'JavaScript',
        file: 'script.js',
        title: 'Repeat work with loops.',
        description: 'Use a loop to process every item in a list without repeating yourself.',
        example: 'for (const color of colors) { console.log(color); }',
        code: startingCode.jsLoops, check: code => /for\s*\([^)]*(?:of|;)[^)]*\)\s*\{/.test(code)
    },
    {
        phase: 'JavaScript',
        file: 'script.js',
        title: 'Create a function.',
        description: 'Package a reusable action inside a function and call it from your program.',
        example: 'function doubleScore(score) { return score * 2; }\nconsole.log(doubleScore(5));',
        code: startingCode.jsFunction, check: code => /function\s+\w+\s*\([^)]*\)\s*\{/.test(code) && /\w+\s*\(/.test(code.replace(/function\s+\w+\s*\([^)]*\)/, ''))
    },
    {
        phase: 'JavaScript',
        file: 'script.js',
        title: 'Build an interactive clicker.',
        description: 'The starter already finds the clicker button and creates a clicks counter. Add a click listener to that button; its callback runs on every click. Inside it, add 1 to clicks, then set button.textContent to a message that includes the updated number. In the fuel example, fuel -= 5 changes a number and textContent displays the result; use the same two-step idea, but count clicks upward by one. Note the exact spelling: textContent, not textContext. Test your result by clicking the preview button.',
        example: `// A different example: a button uses fuel\nconst fuelButton = document.querySelector("#fuelButton");\nlet fuel = 50;\n\n// Run this callback whenever the fuel button is clicked\nfuelButton.addEventListener("click", () => {\n  fuel -= 5; // Change the number\n  fuelButton.textContent = "Fuel left: " + fuel; // Display the new number\n});`,
        code: startingCode.jsProject, check: code => /button\s*\.\s*addEventListener\s*\(\s*["']click["']/.test(code) && /clicks\s*(?:\+\+|\+=\s*1|=\s*clicks\s*\+\s*1)/.test(code) && /button\s*\.\s*textContent\s*=/.test(code)
    }
];

const curriculumVersion = 'website-builder-v3';
const savedState = JSON.parse(localStorage.getItem('codeLabCompletion') || '{}');
const savedCompletion = savedState.version === curriculumVersion
    ? savedState.completed
    : savedState.version === 'website-builder-v2' && Array.isArray(savedState.completed)
        ? savedState.completed.filter(index => index !== lessons.length - 1)
        : [];
let completed = lessons.map((_, index) => savedCompletion.includes(index));
let currentIndex = completed.findIndex(isDone => !isDone);
if (currentIndex === -1) currentIndex = lessons.length - 1;
let currentCode = '';

function updateLineNumbers() {
    lineNumbers.innerHTML = codeEditor.value.split('\n').map((_, index) => index + 1).join('<br>');
}

function saveProgress() {
    localStorage.setItem('codeLabCompletion', JSON.stringify({ version: curriculumVersion, completed: completed.map((isDone, index) => isDone ? index : null).filter(index => index !== null) }));
}

function renderNavigation() {
    lessonNav.innerHTML = lessons.map((lesson, index) => {
        const locked = index > 0 && !completed[index - 1];
        const state = completed[index] ? '&#10003;' : index + 1;
        return `<button class="lesson-item ${index === currentIndex ? 'is-active' : ''} ${completed[index] ? 'is-complete' : ''} ${locked ? 'is-locked' : ''}" data-lesson="${index}" type="button" ${locked ? 'disabled' : ''}><span class="lesson-state">${state}</span><span>${lesson.phase}: ${lesson.title}</span>${index === currentIndex ? '<span class="lesson-arrow">&#8250;</span>' : locked ? '<span class="lesson-lock">&#8226;</span>' : ''}</button>`;
    }).join('');
    lessonNav.querySelectorAll('[data-lesson]').forEach(button => button.addEventListener('click', () => selectLesson(Number(button.dataset.lesson))));
}

function renderLesson() {
    const lesson = lessons[currentIndex];
    currentCode = lesson.code;
    codeEditor.value = currentCode;
    moduleLabel.textContent = `Module ${String(currentIndex + 1).padStart(2, '0')} / ${String(lessons.length).padStart(2, '0')}`;
    fileName.textContent = lesson.file;
    languageLabel.textContent = lesson.phase;
    taskNumber.textContent = String(currentIndex + 1).padStart(2, '0');
    taskType.textContent = `${lesson.phase} TASK`;
    taskTitle.textContent = lesson.title;
    taskDescription.textContent = lesson.description;
    taskExample.textContent = lesson.example;
    taskReferenceBlock.hidden = !lesson.reference;
    taskReference.textContent = lesson.reference || '';
    runLabel.textContent = lesson.phase === 'JavaScript' ? 'Run code' : 'Check task';
    nextButton.hidden = !completed[currentIndex] || currentIndex >= lessons.length - 1;
    const percent = Math.round((completed.filter(Boolean).length / lessons.length) * 100);
    progressText.textContent = `${percent}%`;
    progressBar.style.width = `${percent}%`;
    updateLineNumbers();
    renderPreview();
    renderNavigation();
    clearOutput();
}

function selectLesson(index) {
    if (index > 0 && !completed[index - 1]) return;
    currentIndex = index;
    renderLesson();
}

function showOutput(message, type = 'success') {
    outputScreen.innerHTML = `<span class="output-caret">&gt;</span><span class="console-line ${type === 'error' ? 'console-error' : 'console-success'}">${message}</span>`;
}

function clearOutput() {
    outputScreen.innerHTML = '<span class="output-caret">&gt;</span><span class="muted-output">Complete the task, then run your code.</span>';
}

function renderPreview() {
    const lesson = lessons[currentIndex];
    const code = codeEditor.value.replace(/<\/script/gi, '<\\/script');
    const previewStyle = '<style>html,body{overflow:hidden}body{margin:0;padding:24px;color:#12243a;background:#f4f7fa;font:14px Arial,sans-serif}h1{margin:0 0 10px;font-size:25px}p{line-height:1.5}button{padding:8px 12px;border:0;color:white;background:#285d8c;border-radius:4px}</style>';
    if (lesson.phase === 'HTML') {
        previewFrame.srcdoc = `${code}<style>html,body{overflow:hidden}</style>`;
    } else if (lesson.phase === 'CSS') {
        previewFrame.srcdoc = `${previewStyle}<style>${code}</style><main><h1 id="planet-title">Solar System</h1><article class="museum-label">Museum exhibit</article><div class="photo-strip"><div class="photo">Mountain photo</div><div class="photo">Lake photo</div></div><article class="recipe-card"><h2>Recipe details</h2><p>Fresh ingredients, simple steps.</p></article><article class="moon-card">Europa</article><article class="moon-card">Titan</article></main>`;
    } else {
        previewFrame.srcdoc = `${previewStyle}<main><h1>My website</h1><p id="previewMessage">JavaScript is ready.</p><button id="countButton">Clicks: 0</button></main><script>${code}</script>`;
    }
}

function runCode() {
    const lesson = lessons[currentIndex];
    if (!lesson.check(codeEditor.value)) {
        if (lesson === lessons[lessons.length - 1] && /button\s*\.\s*textContext\s*=/.test(codeEditor.value)) {
            showOutput('Your click handler and clicks += 1 are on the right track. The property is misspelled: use button.textContent (capital C), not textContext, to update the visible button label.', 'error');
        } else if (lesson === lessons[lessons.length - 1]) {
            showOutput('Check that the click handler adds 1 to clicks and then assigns the updated count to button.textContent.', 'error');
        } else {
            showOutput('Not quite. Follow the example and try again.', 'error');
        }
        nextButton.hidden = true;
        return;
    }
    if (lesson.phase === 'JavaScript') {
        if (lesson === lessons[lessons.length - 1]) {
            try {
                Function(codeEditor.value);
                showOutput('Passed! Your interactive project is ready to try in the preview.');
            } catch (error) {
                showOutput(`${error.name}: ${error.message}`, 'error');
                return;
            }
        } else {
            const messages = [];
            try {
                Function('console', codeEditor.value)({ log: (...values) => messages.push(values.join(' ')) });
                showOutput(`Passed! ${messages.join(' ') || 'Your code ran successfully.'}`);
            } catch (error) {
                showOutput(`${error.name}: ${error.message}`, 'error');
                return;
            }
        }
    } else {
        showOutput(`Passed! ${lesson.phase} task complete.`);
    }
    completed[currentIndex] = true;
    saveProgress();
    renderNavigation();
    nextButton.hidden = currentIndex >= lessons.length - 1;
}

codeEditor.addEventListener('input', () => {
    updateLineNumbers();
    renderPreview();
});
codeEditor.addEventListener('paste', event => event.preventDefault());
codeEditor.addEventListener('drop', event => event.preventDefault());
codeEditor.addEventListener('keydown', event => {
    if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'v') || (event.shiftKey && event.key === 'Insert')) {
        event.preventDefault();
        return;
    }
    if (event.key === 'Tab') {
        event.preventDefault();
        const start = codeEditor.selectionStart;
        codeEditor.setRangeText('  ', start, codeEditor.selectionEnd, 'end');
        codeEditor.dispatchEvent(new Event('input', { bubbles: true }));
        return;
    }
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        runCode();
        return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}',
        "'": "'",
        '"': '"',
        '`': '`'
    };
    if (lessons[currentIndex].phase === 'HTML') pairs['<'] = '>';

    const start = codeEditor.selectionStart;
    const end = codeEditor.selectionEnd;
    const value = codeEditor.value;
    const selectedText = value.slice(start, end);

    if (pairs[event.key]) {
        event.preventDefault();
        const closing = pairs[event.key];
        codeEditor.setRangeText(`${event.key}${selectedText}${closing}`, start, end, 'select');
        codeEditor.setSelectionRange(start + 1, start + 1 + selectedText.length);
        codeEditor.dispatchEvent(new Event('input', { bubbles: true }));
        return;
    }

    if (Object.values(pairs).includes(event.key) && start === end && value[start] === event.key) {
        event.preventDefault();
        codeEditor.setSelectionRange(start + 1, start + 1);
        return;
    }

    if (event.key === 'Backspace' && start === end && start > 0) {
        const opening = value[start - 1];
        if (pairs[opening] === value[start]) {
            event.preventDefault();
            codeEditor.setRangeText('', start - 1, start + 1, 'start');
            codeEditor.dispatchEvent(new Event('input', { bubbles: true }));
        }
    }
});
runButton.addEventListener('click', runCode);
nextButton.addEventListener('click', () => selectLesson(currentIndex + 1));
clearButton.addEventListener('click', clearOutput);
resetButton.addEventListener('click', () => { codeEditor.value = currentCode; updateLineNumbers(); renderPreview(); clearOutput(); });

renderLesson();
