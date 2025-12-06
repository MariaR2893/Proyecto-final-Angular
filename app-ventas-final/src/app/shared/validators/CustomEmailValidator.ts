    import { AbstractControl, ValidatorFn } from '@angular/forms';

    export function customEmailValidator(): ValidatorFn {

      return (control: AbstractControl): { [key: string]: any } | null => {
        //console.log(control.value)
        const email = control.value;
        const index=email.indexOf('@')+1
        //console.log(index)
        const dominio= email.substring(index)
        //console.log(dominio)
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        //console.log('isValid', isValid)
        if(isValid){
            if (dominio=='hotmail.com' || dominio=='gmail.com'){
              //console.log('Dominios no válidos')
              return { 'invalidEmailFormat': true };
            }else{
              //console.log('Dominios válidos')
              return null;
            }
        }
        //console.log('End...')
        return { 'invalidEmailFormat': true };
      };
    }
