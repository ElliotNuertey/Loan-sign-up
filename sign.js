function validateForm(){
    let Name = document.getElementById('Username').value.trim();
    let Email = document.getElementById('Email').value.trim();
    let Password = document.getElementById('Password').value;
    let Confirm = document.getElementById('C-password').value;

    let nameError = document.getElementById('Nameerror');
    let emailError = document.getElementById('Emailerror');
    let passError = document.getElementById('Passerror');
    let passError2 = document.getElementById('Passerror2');

    let valid = true;

     // Clear previous errors
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    passError.innerHTML = "";
    passError2.innerHTML = "";

    if(Name === ""){nameError.innerHTML='Enter a valid name'; 
        valid = false;
    }


    if(!Email.includes('@') || !Email.includes('.')){emailError.innerHTML= 'Enter a valid email';
        valid = false;
    }

    if(Password.length < 8){passError.innerHTML= 'Password must be more than 8 characters';
        valid = false;
    }

    if(Confirm !== Password){passError2.innerHTML= 'Enter correct password'
        valid = false;
    }

    if(!valid){  return valid; }
   
}

const form = document.getElementById('form');
form.addEventListener('submit',validateForm);