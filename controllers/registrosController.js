import Service from '../services/registroService.js'

async function listar(req, res) {
    try {
        const { atividade } = req.query
        const resultado = await Service.listar(atividade)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar os registros diários no banco de dados'
        })
    }
}

async function listarPorID(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await Service.listarPorID(codReg)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar o registro diário no banco de dados'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { atividade, status_atv } = req.body
        const resultado = await Service.cadastrar({ atividade, status_atv })

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.status(201).json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar o registro diário no banco de dados'
        })
    }
}

async function alterar(req, res) {
    try {
        const { codReg } = req.params
        const { atividade, status_atv } = req.body
        const resultado = await Service.alterar(codReg, { atividade, status_atv })

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar o registro diário no banco de dados'
        })
    }
}

async function excluir(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await Service.excluir(codReg)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json({
            mensagem: 'Registro diário apagado com sucesso'
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir o registro diário no banco de dados'
        })
    }
}

export default {
    listar,
    listarPorID,
    cadastrar,
    alterar,
    excluir
}