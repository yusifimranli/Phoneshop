let aboutcontainer = document.getElementById("aboutcontainer")
let TextAbout = [
    'Bizim mağazada Apple, Samsung, Xiaomi, Honor, Oppo, Vivo, Realme və digər populyar brendlərin ən son modelləri sizi gözləyir!',
    '⚡️ Hər büdcəyə uyğun telefonlar',
    '📸 Yüksək keyfiyyətli kamera və yaddaş seçimləri',
    '💰 Rəsmi zəmanət və sərfəli qiymətlər',
    '🚚 Tez çatdırılma və peşəkar müştəri xidməti'
]

TextAbout.forEach(about => {
    aboutcontainer.innerHTML += `<p class="text-gray-700">${about}</p>`
})
