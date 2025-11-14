// Contact form handling: client-side validation + local submission feedback
document.addEventListener('DOMContentLoaded', function(){
	const form = document.getElementById('contactForm');
	if(!form) return;

	const submitBtn = document.getElementById('submitBtn');
	const responseBox = document.getElementById('formResponse');

	// Simple email regex (reasonable for client-side checking)
	function isValidEmail(email){
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}

	function clearErrors(){
		form.querySelectorAll('.error').forEach(el=>el.textContent='');
		responseBox.textContent = '';
		responseBox.className = 'response';
	}

	form.addEventListener('submit', function(e){
		e.preventDefault();
		clearErrors();

		const name = form.name.value.trim();
		const email = form.email.value.trim();
		const subject = form.subject.value.trim();
		const message = form.message.value.trim();

		let hasError = false;

		if(!name){
			form.querySelector('#name + .error').textContent = 'Please enter your name.';
			hasError = true;
		}
		if(!email){
			form.querySelector('#email + .error').textContent = 'Please enter your email.';
			hasError = true;
		} else if(!isValidEmail(email)){
			form.querySelector('#email + .error').textContent = 'Please enter a valid email address.';
			hasError = true;
		}
		if(!message){
			form.querySelector('#message + .error').textContent = 'Please enter a message.';
			hasError = true;
		}

		if(hasError){
			responseBox.textContent = 'Please fix the errors above and try again.';
			responseBox.classList.add('error');
			return;
		}

		// Disable button while "sending"
		submitBtn.disabled = true;
		submitBtn.textContent = 'Sending...';

		// Simulate async submission (replace with real network request as needed)
		setTimeout(()=>{
			submitBtn.disabled = false;
			submitBtn.textContent = 'Send Message';
			form.reset();
			responseBox.textContent = 'Thank you — your message has been sent.';
			responseBox.classList.add('success');
		}, 800);
	});
});

