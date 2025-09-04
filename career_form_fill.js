document.addEventListener("DOMContentLoaded", function () {
	console.log('form');
var hiddenInput = document.getElementById("hidden_career_source");
if (hiddenInput) {
hiddenInput.value = window.location.href;
}
});

