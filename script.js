function markPresent(btn) {
    btn.parentElement.innerHTML = "<span class='marked'>Present ✔️</span>";
}

function markAbsent(btn) {
    btn.parentElement.innerHTML = "<span class='marked'>Absent ❌</span>";
}
