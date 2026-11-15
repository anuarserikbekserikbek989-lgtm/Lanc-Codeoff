document.getElementById('send-zakaz').addEventListener('click', function() {
        const nameValue = document.getElementById('name').value;
        const phoneValue = document.getElementById('number').value;
        const messengerValue = document.getElementById('messenger').value;
        const tgToken = "8993659223:AAGUDfeB7H4IALnElm3fSClmgqHgcMHfH5g";
        const tgChatId = "-1003970055038";
        
        const tgMessage = `<b>Новый заказ</b> в Lanc Studio!*\n` +
                          `<b>Клиент:</b> ${nameValue}\n` +
                          `<b>Где его найти?:</b> ${messengerValue}\n` +
                          `<b>Телефон:</b> ${phoneValue}\n` +
                          `<b>Дата:</b> ${new Date().toLocaleDateString()}`;

        const telegramUrl = `https://api.telegram.org/bot${tgToken}/sendMessage?chat_id=${tgChatId}&text=${encodeURIComponent(tgMessage)}&parse_mode=HTML`;
        
       fetch(telegramUrl)
  .then(response => response.json())
  .then(data => {
    if (data.ok) {
        alert('Отправка заказа успешна! Скоро вам напишут, если нету сообщений в течении 2 дней, то пробуйте "Блиц отправка"!')
        
        document.getElementById('name').value = "";
        document.getElementById('number').value = "";
        document.getElementById('messenger').value = "";
    } else {
      alert('Произошла ошибка при отправке в Telegram');
    }
        if (this.value === 'bad') {
        alert('Пожалуйста, выберите мессенджер для способа связи.')
    }
  })
  .catch(error => {
    console.error('Ошибка сети:', error);
  })
    })
const select = document.getElementById('messenger')
select.addEventListener('change', function(){

});