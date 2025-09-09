import {Locator, Page, expect} from "@playwright/test";
import * as child_process from "node:child_process";
import {stateText} from "../utils/test-data";

export class PracticeFormPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly genderRadio: Locator;
    readonly genderLabel: Locator;
    readonly mobile: Locator;
    readonly dateOfBirthday: Locator;
    readonly subjects: Locator;
    readonly hobbySportsRadio: Locator;
    readonly hobbySportsLabel: Locator;
    readonly hobbyMusicRadio: Locator;
    readonly hobbyMusicLabel: Locator;
    readonly upload: Locator;
    readonly address: Locator;
    readonly state: Locator;
    readonly stateOption: Locator;
    readonly city: Locator;
    readonly submit: Locator;
    readonly modal: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator("#firstName");
        this.lastName = page.locator("#lastName");
        this.email = page.locator("#userEmail");
        this.genderRadio = page.getByRole('radio', { name: 'Female', exact: true });
        this.genderLabel = page.locator('#genterWrapper .custom-control-label', { hasText: 'Female' });
        this.mobile = page.locator("#userNumber");
        this.dateOfBirthday = page.locator("#dateOfBirthInput");
        this.subjects = page.locator("#subjectsInput");
        this.hobbySportsRadio = page.getByRole('checkbox', { name: 'Sports', exact: true });
        this.hobbySportsLabel = page.locator('#hobbiesWrapper .custom-control-label', { hasText: 'Sports' });
        this.hobbyMusicRadio = page.getByRole('checkbox', { name: 'Music', exact: true });
        this.hobbyMusicLabel = page.locator('#hobbiesWrapper .custom-control-label', { hasText: 'Music' });
        this.upload = page.locator("#uploadPicture");
        this.address = page.locator("#currentAddress")
        this.state = page.locator("#state");
        this.stateOption = page.locator(".css-26l3qy-menu")
        this.city = page.locator("#city");
        this.submit = page.locator("#submit")
        this.modal = page.locator(".modal-content")
    }
    private async ensureVisible(el: Locator) {
        await el.scrollIntoViewIfNeeded();
        await expect(el).toBeVisible();
    }

    async goto () {
        await this.page.goto("https://demoqa.com/automation-practice-form");
        await this.page.addStyleTag({ content: '#fixedban,#adplus-anchor{display:none!important}' });
        await this.page.locator('#userForm').scrollIntoViewIfNeeded();
    }

    async fillFirstName (text: string) {
        await this.firstName.fill(text);
    }

    async fillLastName (text: string) {
        await this.lastName.fill(text);
    }

    async fillEmail (text: string) {
        await this.email.fill(text);
    }

    async fillMobile (text: string) {
        await this.mobile.fill(text);
    }

    async fillAddress (text: string) {
        await this.ensureVisible(this.address);
        await this.address.fill(text);
    }

    async chooseGender () {
        await this.genderLabel.scrollIntoViewIfNeeded();
        await this.genderLabel.click({ force: true });
        await expect(this.genderRadio).toBeChecked();
    }

    async fillSubject (text: string) {
        await this.subjects.fill(text);
        await this.page.keyboard.press("Enter")
    }

    async selectSports() {
        await this.hobbySportsLabel.scrollIntoViewIfNeeded();
        await this.hobbySportsLabel.click({ force: true });
        // await expect(this.hobbySportsRadio).toBeChecked();
    }

    async selectMusic() {
        await this.hobbyMusicLabel.scrollIntoViewIfNeeded();
        await this.hobbyMusicLabel.click({ force: true });
        // await expect(this.hobbyMusicRadio).toBeChecked();
    }

    async uploadFile (path: string) {
        await this.upload.setInputFiles(path);
    }

    async selectStateCity (state: string, city: string) {
        await this.state.click();
        await this.stateOption.getByText(state, {exact: true}).click();
        await this.city.click();
        await this.stateOption.getByText(city, {exact: true}).click();
    }

    async submitForm () {
        await this.submit.click();
    }

    async expectModalContains(rows: Record<string, string>) {
        for (const [key,value] of Object.entries(rows)) {
            await expect(this.modal).toContainText(key);
            await expect(this.modal).toContainText(value);
        }
        await this.page.locator(".btn btn-primary").click();
    }
}