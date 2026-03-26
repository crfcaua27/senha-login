const desenvolvedorService = require('../service/desenvolvedorService');

class DesenvolvedorController {
    async register(req, res) {
        try {
            const { login, senha } = req.body;
            await desenvolvedorService.registrar(login, senha);
            res.status(201).json({ mensagem: 'sucesso' });
        } catch (error) {
            res.status(400).json({ erro: error.message });
        }
    }

    async login(req, res) {
        try {
            const { login, senha } = req.body;
            await desenvolvedorService.login(login, senha);
            res.status(200).json({ mensagem: 'sucesso' });
        } catch (error) {
            res.status(401).json({ erro: error.message });
        }
    }
}
module.exports = new DesenvolvedorController();