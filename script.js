console.log('Editor loaded!');

function makeBold() {
    document.execCommand('bold', false, null);
}

function makeItalic() {
    document.execCommand('italic', false, null);
}

function makeUnderline() {
    document.execCommand('underline', false, null);
}
