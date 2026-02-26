// Поиск
const searchBtn = document.querySelector('.header__search-btn')
const searchForm = document.querySelector('.header__search-form')

searchBtn.addEventListener('click', e => {
	e.stopPropagation() // Предотвращаем закрытие при клике на кнопку
	searchForm.classList.toggle('active')
})

document.addEventListener('click', e => {
	if (!searchForm.contains(e.target) && !searchBtn.contains(e.target)) {
		searchForm.classList.remove('active')
	}
})
