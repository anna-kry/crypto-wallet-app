"use strict";

const logoutButton = new LogoutButton();

logoutButton.action = () => {
  ApiConnector.logout((response) => {
    console.log("Ответ сервера (logout):", response);

    if (response.success) {
      location.reload();
    } else {
      console.error("Ошибка при выходе:", response.error);
    }
  });
};

ApiConnector.current((response) => {
  console.log("Ответ сервера (current):", response);

  if (response.success) {
    ProfileWidget.showProfile(response.data);
  } else {
    console.error("Ошибка при получении данных:", response.error);
  }
});

const ratesBoard = new RatesBoard();

function updateRates() {
  ApiConnector.getStocks((response) => {
    console.log("Ответ сервера (getStocks):", response);

    if (response.success) {
      ratesBoard.clearTable();
      ratesBoard.fillTable(response.data);
    } else {
      console.error("Ошибка при получении данных:", response.error);
    }
  });
}

updateRates();
setInterval(updateRates, 60000);

const moneyManager = new MoneyManager();

moneyManager.addMoneyCallback = function (data) {
  ApiConnector.addMoney(data, (response) => {
    console.log("Ответ сервера (addmoney):", response);

    if (response.success) {
      ProfileWidget.showProfile(response.data);
      moneyManager.setMessage(true, "Баланс успешно пополнен!");
    } else {
      moneyManager.setMessage(false, response.error);
    }
  });
};

moneyManager.conversionMoneyCallback = function (data) {
  ApiConnector.convertMoney(data, (response) => {
    console.log("Ответ сервера (convertMoney):", response);

    if (response.success) {
      ProfileWidget.showProfile(response.data);
      moneyManager.setMessage(true, "Денежки успешно конвертированы!");
    } else {
      moneyManager.setMessage(false, response.error);
    }
  });
};

moneyManager.sendMoneyCallback = function (data) {
  ApiConnector.transferMoney(data, (response) => {
    console.log("Ответ сервера (transferMoney):", response);

    if (response.success) {
      ProfileWidget.showProfile(response.data);
      moneyManager.setMessage(true, "Перевод успешно выполнен!");
    } else {
      moneyManager.setMessage(false, response.error);
    }
  });
};

const favoritesWidget = new FavoritesWidget();

ApiConnector.getFavorites((response) => {
  console.log("Ответ сервера (getFavorites):", response);

  if (response.success) {
    favoritesWidget.clearTable();
    favoritesWidget.fillTable(response.data);
    moneyManager.updateUsersList(response.data);
  } else {
    console.error("Ошибка при получении данных:", response.error);
  }
});

favoritesWidget.addUserCallback = function (data) {
  ApiConnector.addUserToFavorites(data, (response) => {
    console.log("Ответ сервера (addUserToFavorites):", response);

    if (response.success) {
      favoritesWidget.clearTable();
      favoritesWidget.fillTable(response.data);
      moneyManager.updateUsersList(response.data);
      favoritesWidget.setMessage(true, "Пользователь добавлен");
    } else {
      favoritesWidget.setMessage(false, response.error);
    }
  });
};

favoritesWidget.removeUserCallback = function (data) {
  ApiConnector.removeUserFromFavorites(data, (response) => {
    console.log("Ответ сервера (removeUserFromFavorites):", response);

    if (response.success) {
      favoritesWidget.clearTable();
      favoritesWidget.fillTable(response.data);
      moneyManager.updateUsersList(response.data);
      favoritesWidget.setMessage(true, "Пользователь удалён");
    } else {
      favoritesWidget.setMessage(false, response.error);
    }
  });
};
