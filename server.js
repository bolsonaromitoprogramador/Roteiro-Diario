import express from 'express'
import conexao from './config/db.js'
import registrosRoutes from './routes/registroRoutes.js'
import equipamentos from './routes/registroRoutes.js'
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/registros', registrosRoutes)

// app.get()



app.get ('/produtos/:codigoprod', async (req, res) => {
    const { codigoprod} = req.params;
    const sql = `SELECT * FROM Produtos WHERE codigoprod = ?`;
    try {
        const [linhas] = await conexao.query(sql, [codigoprod]);
        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: "Produto não encontrado"
            });
        }
        res.json(linhas);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Erro ao obter produto"
        });
    }
});

app.post('/produtos', async (req, res) => {
    const { nomeprod, descricao, preco } = req.body;
    const sql = `INSERT INTO Produtos (nomeprod, descricao, preco) VALUES (?, ?, ?)`;
    try {
        const [resultado] = await conexao.query(sql, [nomeprod, descricao, preco]);
        res.status(201).json({
            mensagem: "Produto adicionado com sucesso",
            id: resultado.insertId
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Erro ao adicionar produto"
        });
    }
});

app.put('/produtos/:codigoprod', async (req, res) => {
    const { codigoprod } = req.params;
    const { nomeprod, descricao, preco } = req.body;
    const sql = `UPDATE Produtos SET nomeprod = ?, descricao = ?, preco = ? WHERE codigoprod = ?`;
    try {
        const [resultado] = await conexao.query(sql, [nomeprod, descricao, preco, codigoprod]);
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Produto não encontrado"
            });
        }
        res.json({
            mensagem: "Produto atualizado com sucesso"
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Erro ao atualizar produto"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})