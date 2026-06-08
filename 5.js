function iIstFridayToday() {
    const today = new Date().getDay()
    
    function getDayWord(n) {
        if (n % 10 === 1 && n % 100 !== 11) return "день"
        if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return "дня"
        return "дней"
    }

    if (today === 5) {
        console.log("Сегодня пятница!")
    } else if (today === 6) {
        console.log("Пятница была вчера")
    } else if (today === 4) {
        console.log("Завтра пятница!")
    } else {

        //количество дней до пятницы
        let daysUntilFriday = (5 - today + 7) % 7
        console.log(`Пятница будет через ${daysUntilFriday} ${getDayWord(daysUntilFriday)}`)
    }
}
iIstFridayToday()