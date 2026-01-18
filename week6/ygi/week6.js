function sayHello() {
	console.log("Hello");
}

// DOM model to add a stock list
function addStockList() {
	const stocks = [
		{ name: "Apple", symbol: "AAPL" },
		{ name: "Microsoft", symbol: "MSFT" },
		{ name: "Google", symbol: "GOOGL" },
		{ name: "Amazon", symbol: "AMZN" }
	];
	const container = document.createElement('div');
	container.id = 'stock-list-container';
	const title = document.createElement('h2');
	title.textContent = 'Stock List';
	container.appendChild(title);
	const ul = document.createElement('ul');
	stocks.forEach(stock => {
		const li = document.createElement('li');
		li.textContent = `${stock.name} (${stock.symbol})`;
		ul.appendChild(li);
	});
	container.appendChild(ul);
	document.body.appendChild(container);
}

