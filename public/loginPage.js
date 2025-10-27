"use strict";
const userForm = new UserForm();

userForm.loginFormCallback = (data) => {
  console.log("Данные из формы:", data);

  ApiConnector.login(data, (response) => {
    console.log("Ответ сервера (login):", response);

    if (response.success) {
      location.reload();
    } else {
      const errorMsg = response.error || "Ошибка авторизации";
      userForm.setLoginErrorMessage(errorMsg);
    }
  });
};

userForm.registerFormCallback = (data) => {
  console.log("Данные из формы:", data);

  ApiConnector.register(data, (response) => {
    console.log("Ответ сервера (register):", response);

    if (response.success) {
      location.reload();
    } else {
      const errorMsg = response.error || "Ошибка регистрации";
      userForm.setRegisterErrorMessage(errorMsg);
    }
  });
};
