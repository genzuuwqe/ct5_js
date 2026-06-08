let prices = [   
    'Цена товара - 1200$',   
    'Стоимость - 500$',   
    'Цена не определена', 
    '9999',    
    'Ценовая категория - больше 300$',    
    'Цена за услугу 500 EUR',   
    '150$'
]

function getInfo(arr) {
    const startsWithЦена = arr.filter(item => item.startsWith('Цена')).length
    const endsWith$ = arr.filter(item => item.endsWith('$')).length
    
    return [startsWithЦена, endsWith$]
}

console.log(getInfo(prices))