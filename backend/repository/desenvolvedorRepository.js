const pool = require('../config/db');

class DesenvolvedorRepository {
    async inserir(desenvolvedor) {
        const sql = 'INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)';
        const [result] = await pool.execute(sql, [desenvolvedor.login, desenvolvedor.senha]);
        return result.insertId;
    }

    async buscarPorLogin(login) {
        const sql = 'SELECT * FROM desenvolvedor WHERE login = ?';
        const [rows] = await pool.execute(sql, [login]);
        return rows[0];
    }
}
module.exports = new DesenvolvedorRepository();