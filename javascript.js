// GLOBAL SCOPE: variables available throughout this file
const response = fakeSendData({ name: signupForm.name.value, email: signupForm.email.value, qty: signupForm.qty.value });
formMessage.textContent = `Success: ${response.message}`;
// reset after successful submit
signupForm.reset();
 else {
formMessage.textContent = 'Errors: ' + result.errors.join(' ');
}



// fakeSendData demonstrates a function with parameters and a return value
// Parameters: payload (object)
// Returns: object representing server response
function fakeSendData(payload){
// local simulation of processing payload
console.log('Sending payload to server (simulated):', payload);
return { ok: true, message: `Thanks, ${payload.name || 'friend'}! Your ${payload.qty} item(s) were received.` };
}


// Reset handler to show scope and direct DOM manipulation
function resetFormHandler(){
signupForm.reset();
formMessage.textContent = '';
// Create a small visual cue by briefly adding animate-reveal to product
productEl.classList.remove('animate-reveal');
// Force reflow then add it again
// eslint-disable-next-line no-unused-expressions
productEl.offsetWidth;
productEl.classList.add('animate-reveal');
}


// Attach event listeners (top-level script execution)
if(toggleBtn){
toggleBtn.addEventListener('click', toggleDetails);
}


if(signupForm){
signupForm.addEventListener('submit', formSubmitHandler);
}


if(resetBtn){
resetBtn.addEventListener('click', resetFormHandler);
}


// Demonstrate scoping differences: globalVar vs localVar
var globalVar = 'I am global (var)';
(function demonstrateScope(){
let localVar = 'I am local (let)';
console.log(globalVar); // accessible
console.log(localVar); // accessible here
})();
// console.log(localVar); // would throw: localVar is not defined (uncomment to test in debugging)


// End of script.js