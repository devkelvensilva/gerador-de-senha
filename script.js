document.querySelector('#generatePassword').addEventListener('click', ()=>{
    const passwordOutput = document.querySelector('#passwordOutput')
    const tamanhoSenha = document.querySelector('#passwordLength').value
    const includeUppercase = document.querySelector('#includeUppercase').checked
    const includeNumbers = document.querySelector('#includeNumbers').checked
    const includeSynbols = document.querySelector('#includeSymbols').checked
    
    passwordOutput.textContent = generatePassword (tamanhoSenha, includeUppercase, includeNumbers, includeSynbols)
})

function generatePassword(length, includeUppercase, includeNumbers, includeSynbols){
    const lowercase = 'abcdefghijklmnopqrstuvxywz'
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVXYWZ'
    const numbers = '0123456789'
    const symbols = '!@#$%¨&*()_+=|\<,>.:;?/}]^~{['

    let characters = lowercase
    if(includeUppercase) characters += uppercase
    if(includeNumbers) characters += numbers
    if(includeSynbols) characters += symbols

// Se nenhuma opção foi marcada e lenght invalido
    if (!includeUppercase && !includeNumbers && !includeSynbols &&(!length || length <=0)) {
        alert("Por favor, selecione pelo menos uma opção para gerar senha")
    }
    let password = ''
    for(let i =0;i < length;i++){
        const randomIndex = Math.floor(Math.random() * characters.length)
        password += characters[randomIndex]
    }return password
}
