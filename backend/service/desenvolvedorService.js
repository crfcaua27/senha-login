const bcrypt = require('bcryptjs');
const desenvolvedorRepository = require('../repository/desenvolvedorRepository');
const Desenvolvedor = require('../entity/Desenvolvedor');

class DesenvolvedorService {
    async registrar(login, senha) {
        const usuarioExistente = await desenvolvedorRepository.buscarPorLogin(login);
        if (usuarioExistente) throw new Error('Usuário já existe');
        
        const salt = await bcrypt.genSalt(10);
        const senhaCriptografada = await bcrypt.hash(senha, salt);
        
        const novoDev = new Desenvolvedor(null, login, senhaCriptografada);
        await desenvolvedorRepository.inserir(novoDev);
        return { sucesso: true };
    }

    async login(login, senha) {
        const usuario = await desenvolvedorRepository.buscarPorLogin(login);
        if (!usuario) throw new Error('Usuário não encontrado');

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) throw new Error('Senha inválida');

        return { sucesso: true };
    }
}
module.exports = new DesenvolvedorService();