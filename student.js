const user = JSON.parse(localStorage.getItem("user"));


document.body.innerHTML = `
    <div>
        <p>Name:${user.name}</p>
        <p>Coin:${user.coin}</p>
        <p>HP:${user.hp}</p>
        <p>Guruh:${user.guruh}</p>
    </div>
`