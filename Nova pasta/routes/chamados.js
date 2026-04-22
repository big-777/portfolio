import { pool } from '../db.js';

export default async function chamadosRoutes(app, options) {

  // Criar chamado
  app.post('/chamados', async (req, reply) => {
    const { titulo, descricao, usuario_id } = req.body;

    if (!titulo || !descricao) {
      return reply.code(400).send({ erro: 'Campos obrigatórios' });
    }

    const result = await pool.query(
      'INSERT INTO chamados (titulo, descricao, usuario_id) VALUES ($1, $2, $3) RETURNING *',
      [titulo, descricao, usuario_id]
    );

    return result.rows[0];
  });

  // Listar chamados
  app.get('/chamados', async () => {
    const result = await pool.query('SELECT * FROM chamados ORDER BY criado_em DESC');
    return result.rows;
  });

  // Buscar por ID
  app.get('/chamados/:id', async (req) => {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM chamados WHERE id = $1',
      [id]
    );

    return result.rows[0] || { erro: 'Chamado não encontrado' };
  });

  // Atualizar chamado
  app.put('/chamados/:id', async (req) => {
    const { id } = req.params;
    const { titulo, descricao } = req.body;

    const result = await pool.query(
      'UPDATE chamados SET titulo=$1, descricao=$2 WHERE id=$3 RETURNING *',
      [titulo, descricao, id]
    );

    return result.rows[0];
  });

  // Deletar chamado
  app.delete('/chamados/:id', async (req) => {
    const { id } = req.params;

    await pool.query('DELETE FROM chamados WHERE id=$1', [id]);

    return { mensagem: 'Chamado deletado' };
  });

}