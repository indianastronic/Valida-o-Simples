document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.querySelector('form'); 
    
    
    form.addEventListener('submit', function(event) {
        
        event.preventDefault(); 
        
        validarEArmazenarDados();
    });

    
    exibirDadosSalvos();
});



function validarEArmazenarDados() {
   
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    
   
    if (!email.includes('@') || email.length < 5) {
        alert('Por favor, insira um email válido (deve conter "@" e ser mais longo).');
        return; 
    }

   
    if (nome.length < 2) {
        alert('Por favor, insira um nome válido.');
        return;
    }

    if (senha.length < 6) {
        alert('A senha deve ter no mínimo 6 caracteres.');
        return;
    }

    
    const novoUsuario = {
        nome: nome,
        email: email,
        
        senha: senha 
    };

    
    salvarUsuario(novoUsuario);

    
    alert('Cadastro realizado e dados salvos no LocalStorage!');
    document.querySelector('form').reset(); 
    exibirDadosSalvos(); 
}



const STORAGE_KEY = 'usuariosCadastrados';

/**
 
 * @param {object} usuario 
 */
function salvarUsuario(usuario) {
    
    let usuarios = obterUsuariosSalvos();

   
    if (usuarios.some(u => u.email === usuario.email)) {
         console.warn(`Email ${usuario.email} já cadastrado.`);
         return;
    }
    
    usuarios.push(usuario);

    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
}

/**
 * Obtém a lista de usuários do LocalStorage.
 * @returns {Array<object>} 
 */
function obterUsuariosSalvos() {
    const usuariosJSON = localStorage.getItem(STORAGE_KEY);
    
   
    return usuariosJSON ? JSON.parse(usuariosJSON) : [];
}



function exibirDadosSalvos() {
    const usuarios = obterUsuariosSalvos();
    console.log('--- Dados Atuais no LocalStorage ---');
    
    if (usuarios.length === 0) {
        console.log('Nenhum usuário cadastrado.');
    } else {
        usuarios.forEach((usuario, index) => {
            
            console.log(`[${index + 1}] Nome: ${usuario.nome}, Email: ${usuario.email}, Senha: ${usuario.senha}`);
        });
    }
}