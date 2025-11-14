// Simple typing effect for dynamic text
document.addEventListener('DOMContentLoaded', function () {
	const el = document.getElementById('dynamic-text');
	if (!el) return;

	const phrases = [
		'a developer',
		'a designer',
		'a problem solver',
		'someone learning every day'
	];

	let part = 0;
	let partIndex = 0;
	let intervalVal;

	function startTyping() {
		const text = phrases[part];
		if (partIndex < text.length) {
			el.innerHTML += text.charAt(partIndex);
			partIndex++;
		} else {
			clearInterval(intervalVal);
			setTimeout(() => {
				intervalVal = setInterval(startDeleting, 50);
			}, 1000);
		}
	}

	function startDeleting() {
		const text = phrases[part];
		if (partIndex > 0) {
			el.innerHTML = text.substring(0, partIndex - 1);
			partIndex--;
		} else {
			clearInterval(intervalVal);
			part = (part + 1) % phrases.length;
			setTimeout(() => {
				intervalVal = setInterval(startTyping, 120);
			}, 200);
		}
	}

	intervalVal = setInterval(startTyping, 120);
});
