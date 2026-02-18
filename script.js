let container = document.querySelector('.grid-container')


function RandomColor() {
	let a = Math.floor(Math.random() * 255)
	let b = Math.floor(Math.random() * 255)
	let c = Math.floor(Math.random() * 255)
	return `rgb(${a} ${b} ${c})`
}

function createGrid(size) {
	container.innerHTML = ""

	let elementSize = 500 / size
	
	for (let i = 0; i < size * size; i++) {
		const element = document.createElement('div')
		element.classList.add('square')

		element.style.width  = `${elementSize}px`
		element.style.height = `${elementSize}px`

		container.appendChild(element)

		element.addEventListener('mouseover', () => {
			element.style.backgroundColor = RandomColor()
		})
	}
	
	
}
createGrid(16)


let changeSize = document.querySelector('#changeSize')

changeSize.addEventListener('click', () => {
	let newSize = prompt('Введите размер сетки(не больше 100)')
	if (newSize > 100 || newSize <= 0) {
		alert('Неверное значение')
		return
	} else {
		createGrid(newSize)
	}
})

let reset = document.querySelector('#reset')

reset.addEventListener('click', () => {
	let squareEl = document.querySelectorAll('.square')
	squareEl.forEach(el => {
		el.style.backgroundColor = '#FFF'

	})
})
