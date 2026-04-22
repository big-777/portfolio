import { pool } from '../db.js';

export default async function userRoutes(app, options) {

  // Criar usuário
  app.post('/usuarios', async (req, reply) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return reply.code(400).send({ erro: 'Campos obrigatórios' });
    }

    const result = await pool.query(
      'INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3) RETURNING *',
      [nome, email, senha]
    );

    return result.rows[0];
  });

  // Listar usuários
  app.get('/usuarios', async () => {
    const result = await pool.query('SELECT * FROM usuarios');
    return result.rows;
  });

  // Buscar por ID
  app.get('/usuarios/:id', async (req) => {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM usuarios WHERE id = $1',
      [id]
    );

    return result.rows[0] || { erro: 'Usuário não encontrado' };
  });

  // Atualizar usuário
  app.put('/usuarios/:id', async (req) => {
    const { id } = req.params;
    const { nome, email, senha } = req.body;

    const result = await pool.query(
      'UPDATE usuarios SET nome=$1, email=$2, senha=$3 WHERE id=$4 RETURNING *',
      [nome, email, senha, id]
    );

    return result.rows[0];
  });

  // Deletar usuário
  app.delete('/usuarios/:id', async (req) => {
    const { id } = req.params;

    await pool.query('DELETE FROM usuarios WHERE id=$1', [id]);

    return { mensagem: 'Usuário deletado' };
  });
}