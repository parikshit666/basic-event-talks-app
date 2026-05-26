const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

// Mock Data
const talks = [
    { id: 1, title: 'AI Talk', speakers: ['Alex Rivera'], categories: ['AI'] },
    { id: 2, title: 'Node Talk', speakers: ['Sarah Chen'], categories: ['Backend'] }
];

// Load the main.js file content
const mainJsContent = fs.readFileSync(path.join(__dirname, 'public', 'js', 'main.js'), 'utf8');

// Set up the DOM
const dom = new JSDOM('<!DOCTYPE html><html><body><input id="categorySearch"><div id="schedule"></div></body></html>');
const { window } = dom;
global.window = window;
global.document = window.document;
global.navigator = window.navigator;

// Mock fetch
global.fetch = (() => Promise.resolve({
    json: () => Promise.resolve(talks)
}));

// We need to wrap the code to avoid immediate execution or handle it carefully
// Since main.js uses DOMContentLoaded, we can trigger it.

try {
    // Inject the code into the mock environment
    const script = new window.Function(mainJsContent);
    
    // We need to trigger DOMContentLoaded manually
    const event = new window.Event('DOMContentLoaded');
    window.document.dispatchEvent(event);

    // Give it a small delay to "fetch" and "render"
    setTimeout(() => {
        const searchInput = window.document.getElementById('categorySearch');
        const schedule = window.document.getElementById('schedule');

        // Test Speaker Search: "Sarah"
        searchInput.value = 'Sarah';
        searchInput.dispatchEvent(new window.Event('input'));

        const html = schedule.innerHTML;
        const hasSarah = html.includes('Sarah Chen');
        const hasAlex = html.includes('Alex Rivera');

        console.log('--- Test Results ---');
        console.log(`Searching for "Sarah": ${hasSarah ? 'PASS' : 'FAIL'}`);
        console.log(`Should NOT show "Alex": ${!hasAlex ? 'PASS' : 'FAIL'}`);

        // Test Category Search: "AI"
        searchInput.value = 'AI';
        searchInput.dispatchEvent(new window.Event('input'));

        const html2 = schedule.innerHTML;
        const hasSarah2 = html2.includes('Sarah Chen');
        const hasAlex2 = html2.includes('Alex Rivera');

        console.log(`Searching for "AI": ${hasAlex2 ? 'PASS' : 'FAIL'}`);
        console.log(`Should NOT show "Sarah": ${!hasSarah2 ? 'PASS' : 'FAIL'}`);
        
        if (hasSarah && !hasAlex && hasAlex2 && !hasSarah2) {
            console.log('\nAll tests passed successfully!');
            process.exit(0);
        } else {
            console.log('\nSome tests failed.');
            process.exit(1);
        }
    }, 100);

} catch (e) {
    console.error('Test script error:', e);
    process.exit(1);
}
