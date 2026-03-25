const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");
const expected = document.getElementById("expected");
const actual = document.getElementById("actual");
const result = document.getElementById("result");

compareBtn.addEventListener("click", function(){ 
    result.innerHTML = "";
    result.className = "";

    if (!expected.value.trim() || !actual.value.trim()) {
        result.innerHTML = "<li>Please enter text in both areas.</li>";
        return;
    }

    const linesExpected = expected.value.split("\n");
    const RealLines = actual.value.split("\n");

    let isdifferent = false;

    
    if (linesExpected.length !== RealLines.length) {
        let li = document.createElement("li");
        li.textContent = `Line count differs (Expected: ${linesExpected.length}, Actual: ${RealLines.length})`;
        result.appendChild(li);
        isdifferent = true;
    }

    linesExpected.forEach((line, index) => {
        if (line !== RealLines[index]) {
            let li = document.createElement("li");
            li.textContent = `Line ${index + 1} does not match`;
            result.appendChild(li);
            isdifferent = true;
        }
    });

    if (isdifferent) {
        result.classList.add("change");

        let header = document.createElement("li");
        header.textContent = "Texts are different";
        result.prepend(header);

    } 

    else {
        result.classList.add("nochange");
        result.innerHTML = "<li>No differences found</li>";
    }
});

clearBtn.addEventListener("click", function() {
    expected.value = "";
    actual.value = "";
    result.innerHTML = "";
    result.className = "";
});