console.log('Editor loaded!');
console.log('Version 1.0');

function makeBold() {
    document.execCommand('bold', false, null);
}

function makeItalic() {
    document.execCommand('italic', false, null);
}

function makeUnderline() {
    document.execCommand('underline', false, null);
}

function changeFontSize(size) {
    document.execCommand('fontSize', false, size);
}

function changeFontColor(color) {
    document.execCommand('foreColor', false, color);
}

function changeBackgroundColor(color) {
    document.execCommand('backColor', false, color);
}

function changeFontFamily(font) {
    document.execCommand('fontName', false, font);
}

function alignText(alignment) {
    document.execCommand('justify' + alignment.charAt(0).toUpperCase() + alignment.slice(1), false, null);
}

function makeList(type) {
    document.execCommand(type, false, null);
}

function indentText() {
    document.execCommand('indent', false, null);
}

function outdentText() {
    document.execCommand('outdent', false, null);
}

function undo() {
    document.execCommand('undo', false, null);
}

function redo() {
    document.execCommand('redo', false, null);
}

function strikethrough() {
    document.execCommand('strikeThrough', false, null);
}

function subscript() {
    document.execCommand('subscript', false, null);
}

function superscript() {
    document.execCommand('superscript', false, null);
}

function makeHeading(tag) {
    document.execCommand('formatBlock', false, tag);
}

function blockquote() {
    document.execCommand('formatBlock', false, 'blockquote');
}

function insertHR() {
    document.execCommand('insertHorizontalRule', false, null);
}

function addLink() {
    var url = prompt('Enter URL:');
    if (url) {
        document.execCommand('createLink', false, url);
    }
}

function removeLink() {
    document.execCommand('unlink', false, null);
}

function insertImage() {
    var url = prompt('Enter image URL:');
    if (url) {
        document.execCommand('insertImage', false, url);
    }
}

function selectAll() {
    document.execCommand('selectAll', false, null);
}

function clearFormat() {
    document.execCommand('removeFormat', false, null);
}

function saveContent() {
    var content = document.getElementById('editor').innerHTML;
    localStorage.setItem('editorContent', content);
    alert('Content saved!');
}

function loadContent() {
    var content = localStorage.getItem('editorContent');
    if (content) {
        document.getElementById('editor').innerHTML = content;
    }
}

function updateStats() {
    var text = document.getElementById('editor').innerText;
    var words = text.trim().split(/\s+/).filter(function(word) { return word.length > 0; }).length;
    var chars = text.length;
    document.getElementById('wordCount').textContent = words;
    document.getElementById('charCount').textContent = chars;
}

function printContent() {
    window.print();
}

function exportHTML() {
    var content = document.getElementById('editor').innerHTML;
    var blob = new Blob([content], {type: 'text/html'});
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'document.html';
    a.click();
}

function codeBlock() {
    document.execCommand('formatBlock', false, 'pre');
}

function insertTable() {
    var rows = prompt('Rows:', '2');
    var cols = prompt('Columns:', '2');
    if (rows && cols) {
        var table = '<table border="1">';
        for (var i = 0; i < rows; i++) {
            table += '<tr>';
            for (var j = 0; j < cols; j++) {
                table += '<td>Cell</td>';
            }
            table += '</tr>';
        }
        table += '</table>';
        document.execCommand('insertHTML', false, table);
    }
}

var darkMode = false;
function toggleDarkMode() {
    darkMode = !darkMode;
    if (darkMode) {
        document.body.style.background = '#2b2b2b';
        document.body.style.color = '#fff';
        document.querySelector('.container').style.background = '#3b3b3b';
    } else {
        document.body.style.background = '#f0f0f0';
        document.body.style.color = '#000';
        document.querySelector('.container').style.background = 'white';
    }
}

var zoomLevel = 100;
function zoomIn() {
    zoomLevel += 10;
    document.getElementById('editor').style.fontSize = zoomLevel + '%';
}

function zoomOut() {
    zoomLevel -= 10;
    document.getElementById('editor').style.fontSize = zoomLevel + '%';
}

function findText() {
    var searchText = prompt('Find:');
    if (searchText) {
        window.find(searchText);
    }
}

// Auto-save every 30 seconds
setInterval(function() {
    var content = document.getElementById('editor').innerHTML;
    localStorage.setItem('editorContent', content);
}, 30000);

function copyAll() {
    document.getElementById('editor').focus();
    document.execCommand('selectAll', false, null);
    document.execCommand('copy', false, null);
    alert('Content copied!');
}

function toUpperCase() {
    var editor = document.getElementById('editor');
    editor.innerText = editor.innerText.toUpperCase();
}

function toLowerCase() {
    var editor = document.getElementById('editor');
    editor.innerText = editor.innerText.toLowerCase();
}

function insertEmoji() {
    var emojis = ['😀', '😂', '😊', '😍', '🤔', '👍', '❤️', '🎉', '🔥', '✨'];
    var emoji = prompt('Pick emoji number (1-10):\n1:😀 2:😂 3:😊 4:😍 5:🤔\n6:👍 7:❤️ 8:🎉 9:🔥 10:✨');
    if (emoji && emoji >= 1 && emoji <= 10) {
        document.execCommand('insertHTML', false, emojis[emoji - 1]);
    }
}

function clearAll() {
    if (confirm('Clear all content?')) {
        document.getElementById('editor').innerHTML = '';
        updateStats();
    }
}
