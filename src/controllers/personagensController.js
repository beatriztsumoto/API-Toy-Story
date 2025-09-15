import dados from "../models/dados.js";
const { personagens } = dados;

const getAllPersonagens = ( req, res ) => {
    const resultado = personagens;

    res.status(200).json({
        total: resultado.length,
        personagens: resultado
    })
};

const getPersonagensById = (req, res) => {
    let id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    res.status(200).json({
        success:true,
        personagem: personagem
    })
};

const createPersonagens = (req, res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body;

    if(!nome || !tipo){
        return res.status(400).json({
            success: false, 
            message: "Nome e tipo são obrigatorios!"
        });
    }

    const novopersonagem = {
        id: personagens.length + 1,
        nome: nome,
        tipo: tipo,
        anoFabricacao: anoFabricacao,
        cor: cor,
        quantidadeEstoque: quantidadeEstoque
    }

    personagens.push(novopersonagem);

    res.status(201).json({
        success: true,
        message: "Personagem cadastrada com sucesso!",
        personagem: novopersonagem
    })
};

const deletePersonagem = (req, res) => {
    let id =parseInt(req.params.id);

    const personagemParaRemover = personagens.find(p => p.id === id); 

    if(!personagemParaRemover) {
        return res.status(404).json({
            success: false,
            message: "Esse personagem não existe"
        })
    }

    const personagensFiltrados = personagens.filter(personagem => personagem.id != id);

    personagens.splice(0, personagens.length, ...personagensFiltrados);

    res.status(200).json({
        success: true,
        message: "O personagem foi removido com sucesso",
        personagemRemovido: personagemParaRemover
    })

};

const updatePersonagens = (req,res) => {
 
    const id = parseInt(req.params.id);
    const {nome,tipo , anoFabricacao, cor, quantidadeEstoque } = req.body;

    const idPraEditar = id;

    if(isNaN(idPraEditar)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser um numero valido!!!"
        })
    }
    const personagemExiste = personagens.find(personagem => personagem.id === idPraEditar);

    if(!personagemExiste) {
        return res.status(404).json({
            success: false,
            message:`Personagem com id: ${id} não existe.`
        })
    }

    const personagensAtualizados = personagens.map(personagem => personagem.id === idPraEditar ? {
        ...personagem,
        ...(nome && {nome}),
        ...(tipo && {tipo}),
        ...(anoFabricacao&& {anoFabricacao: parseInt(anoFabricacao)}),
        ...(cor && {cor}),
        ...(quantidadeEstoque && {quantidadeEstoque:parseInt(quantidadeEstoque)})
    } : personagem)

    personagens.splice(0, personagens.length, ...personagensAtualizados);

    const personagemNovo = personagens.find(personagem => personagem.id === idPraEditar);

    res.status(200).json({
        success: true,
        message: `Dados do personagem ID ${idPraEditar} atualizados com sucesso!`,
        personagem: personagemNovo
    })

};
export{ getAllPersonagens, getPersonagensById, createPersonagens, deletePersonagem, updatePersonagens };