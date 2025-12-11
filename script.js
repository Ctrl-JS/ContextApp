let data = {};

        document.getElementById('fileInput').addEventListener('change', function(event) {
            const file = event.target.files[0];
            const reader = new FileReader();
            reader.onload = function(e) {
                data = JSON.parse(e.target.result);
                loadText();
            }
            reader.readAsText(file);
        });

        document.getElementById('add').addEventListener('click', function() {addText(prompt('Add text'))});
document.getElementById('newFile').addEventListener('click', function() {newFile()});
document.getElementById('saveFile').addEventListener('click', function() {saveFile()});
document.getElementById('addTrans').addEventListener('click', function() {data.trans = data.trans + ' ' + prompt('Add Translated Text').replaceAll('\\n', '\n');document.getElementById('translatedText').innerHTML=data.trans});
document.getElementById('editTrans').addEventListener('click', function() {data.trans = prompt('Edit Translation', data.trans) || data.trans.replaceAll('\\n', '\n');document.getElementById('translatedText').innerHTML=data.trans});
document.getElementById('search').addEventListener('click', function() {window.open('https://en.wiktionary.org/wiki/' + document.getElementsByClassName('selected')[0].innerHTML, '_blank')});
document.getElementById('search2').addEventListener('click', function() {window.open('https://www.perseus.tufts.edu/hopper/morph?l='+ document.getElementsByClassName('selected')[0].innerHTML + '&la=greek', '_blank')});

        function loadText() {
            const originalTextContainer = document.getElementById('originalText');
            const translatedTextContainer = document.getElementById('translatedText');
            originalTextContainer.innerHTML = '';

            data.words.forEach((wordObj, index) => {
                const originalSpan = document.createElement('span');
                originalSpan.innerText = wordObj.or;
                originalSpan.className = 'word';
                originalSpan.onclick = () => selectWord(index);
                originalTextContainer.appendChild(originalSpan);
                originalTextContainer.appendChild(document.createTextNode(' '));
            });

            translatedTextContainer.innerHTML = data.trans;

            document.getElementById('commentText').value = '';
        }

        function selectWord(index) {
            document.querySelectorAll('.word').forEach(el => el.classList.remove('selected'));
            const wordObj = data.words[index];

            const originalWordSpan = document.getElementById('originalText').children[index];
            originalWordSpan.classList.add('selected');

            // Select corresponding translated words
            //const translatedSpans = Array.from(document.getElementById('translatedText').children);
            //const translationIndexes = wordObj.translation.map(t => translatedSpans.findIndex(span => span.innerText === t));

            //translationIndexes.forEach(i => translatedSpans[i].classList.add('selected'));

            // Load the comment for the selected word
            document.getElementById('commentText').value = wordObj.comment || '';
            document.getElementById('commentText').oninput = function() {
                data.words[index].comment = this.value;
            };
        }

        function saveFile() {
            const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = data.name + '.greek';
            link.click();
        }

        function newFile() {
            data = {"words": [], "trans": [], "name": ""}
            data.name = prompt('File name:')
            addText(prompt('New file created. Add original text:'))
        }

        function addText(string) {
            const wordList = string.split(" ");
            //var lastId = data.words[data.words.lenght-1] + 1
            for (var i = 0; i < wordList.length; i += 1) {
              data.words.push({
                  //"id": lastId,
                  "or": wordList[i],
                  "comment": ""
              })
              //lastId = lastId + 1
            };
            loadText();
        }