import * as data from "../helpers/default_data.json"
import * as main_page from "../locators/main_page.json"
import * as result_page from "../locators/result_page.json"
import * as recovery_password_page from "../locators/recovery_password_page.json"


describe('Проверка авторизации', function () {

      beforeEach('Начало теста', function () {
         cy.visit('/');
         cy.get(main_page.fogot_pass_btn).should('have.css', 'color', 'rgb(0, 85, 152)');
           }); // предусловие. открыть сайт и проверить цвет 

     afterEach('Конец теста', function () {
         cy.get(result_page.close).should('be.visible');
        }); // есть крестик и он виден пользователю



   
   
    it('1.Верный логин и верный пароль', function () {
        cy.get(main_page.email).type(data.login); // ввести логин ПРАВИЛЬНЫЙ
        cy.get(main_page.password).type(data.password); // ввести пароль ПРАВИЛЬНЫЙ
        cy.get(main_page.login_button).click(); // нажать кнопку войти
        cy.get(result_page.title).contains('Авторизация прошла успешно'); // проверка, что после авт. видно текст
        cy.get(result_page.title).should('be.visible'); // ответ виден пользователю 
        
    })


       it('2.Восстановление пароля', function () {
        cy.get(main_page.fogot_pass_btn).click(); // нажать на кнопку восстановить пароль
        cy.get(recovery_password_page.email).type(data.login); // ввести логин ПРАВИЛЬНЫЙ
        cy.get(recovery_password_page.send_button).click(); // нажать кнопку отправить
        cy.get(result_page.title).contains('Успешно отправили пароль на e-mail'); // проверка, что видно правильный текст
        
    })
    

       it('3.Верный логин и НЕверный пароль', function () {
        cy.get(main_page.email).type(data.login); // ввести логин ПРАВИЛЬНЫЙ
        cy.get(main_page.password).type('qa_one_love7'); // ввести пароль НЕПРАВИЛЬНЫЙ
        cy.get(main_page.login_button).click(); // нажать кнопку войти
        cy.get(result_page.title).contains('Такого логина или пароля нет'); // проверка, что после авт. видно текст
        cy.get(result_page.title).should('be.visible'); // ответ виден пользователю 
        
    })


       it('4.НЕверный логин и верный пароль', function () {
        cy.get(main_page.email).type('german@dolniko.ru'); // ввести логин НЕПРАВИЛЬНЫЙ
        cy.get(main_page.password).type(data.password); // ввести пароль ПРАВИЛЬНЫЙ
        cy.get(main_page.login_button).click(); // нажать кнопку войти
        cy.get(result_page.title).contains('Такого логина или пароля нет'); // проверка, что после авт. видно текст
        cy.get(result_page.title).should('be.visible'); // ответ виден пользователю 
        
    })


       it('5.Проверка валидации, что в логине есть @', function () {
        cy.get(main_page.email).type('germandolnikov.ru'); // ввести логин без собачки
        cy.get(main_page.password).type(data.password); // ввести пароль ПРАВИЛЬНЫЙ
        cy.get(main_page.login_button).click(); // нажать кнопку войти
        cy.get(result_page.title).contains('Нужно исправить проблему валидации'); // проверка, что после авт. видно текст
        cy.get(result_page.title).should('be.visible'); // ответ виден пользователю 
        
    })


      it('6. Приведение к строчным буквам в логине БАГ тест', function () {
        cy.get(main_page.email).type('GerMan@Dolnikov.ru'); // ввести логин ПРАВИЛЬНЫЙ но в разном регистре
        cy.get(main_page.password).type(data.password); // ввести пароль ПРАВИЛЬНЫЙ
        cy.get(main_page.login_button).click(); // нажать кнопку войти
        cy.get(result_page.title).contains('Авторизация прошла успешно'); // проверка, что после авт. видно текст
        cy.get(result_page.title).should('be.visible'); // ответ виден пользователю 
        
    })


  
})

