

const ref = {
    formElem: document.querySelector('.js-main-form'),
};

import{ sendData, getData } from './render-func';

ref.formElem.addEventListener('input', handleMainFormInput);
function handleMainFormInput() {
    const formData = new FormData(ref.formElem);
    const ObjFormData = {
        name: formData.get('user-Name').trim(),
        phone: formData.get('user-Phone').trim(),
        timeLine: formData.get('user-TimeLine').trim(),
        email: formData.get('user-Email').trim(),
        option: formData.get('user-Category'),
        message: formData.get('user-Message').trim(),
    }
    sendData('data', ObjFormData);
}

ref.formElem.addEventListener('submit', handleMainFormSubmit);
function handleMainFormSubmit(event) {
    event.preventDefault();
    ref.formElem.reset();
}

document.addEventListener('DOMContentLoaded', () => {
    
})