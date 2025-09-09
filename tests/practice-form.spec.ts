import {test, expect} from "@playwright/test";
import {user, path, stateText} from "../utils/test-data";
import {PracticeFormPage} from "../pages/PracticeForm";

test.describe ("DemoQA: Practice Form" , () => {
    let form: PracticeFormPage;

    test.beforeEach(async ({page}) => {
        form = new PracticeFormPage(page);
        await form.goto();
    });

    test ("Успешная отправка формы", async ({}) => {
        await form.fillFirstName(user.firstName);
        await form.fillLastName(user.lastName);
        await form.fillEmail(user.email);
        await form.fillMobile(user.mobile)
        await form.fillAddress(user.address);
        await form.chooseGender();
        await form.fillSubject(user.subjects[1]);
        await form.selectSports();
        await form.selectMusic();
        await form.uploadFile(user.picturePath);
        await form.selectStateCity(user.state, user.city);
        await form.submitForm();
        await form.expectModalContains({
            'Student Name': 'Olesia Ibragimova',
            'Student Email': 'qwerty@test.com',
            'Gender': 'Female',
            'Mobile': '9991112233', // проверь точный формат в модалке
            'Subjects': 'English',                // если несколько: 'Maths, English'
            'Hobbies': 'Sports, Music',
            'Picture': 'picture.jpg',             // только имя файла
            'Address': 'Some address, 10',
            'State and City': 'NCR Delhi'
        })
    })
});