// Passo 1: Importar o motor do banco (sqlite3)  e o tradutor cerebro do sqlite

const sqlite3 = require('sqlite3');

const { open } = require('sqlite');

// Passo 2: criar a função assincrona para gerenciar o banco de dados

const criarBanco = async () => {




    // Passo 3: Abrir o banco de dados e exportar a função
    //  O await é necessário para esperar a abertura do banco de dados antes de prosseguir com as operações

    const db = await open({
        filename: './database.db',
        // nome do arquivo que será criado para armazenar o banco de dados

        driver: sqlite3.Database,
        // O motor que vai realizar as operações
    })

    // Passo 4: Criar a tabela de produtos
    await db.exec(`
    
    CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        categoria TEXT,
        quantidade INTEGER,
        preco REAL
)
    `)

    console.log('Tabela de produtos criada com sucesso!')

    // Passo 5: Inserir dados na nossa tabela (linhas) - c - Create

    await db.exec(`
    INSERT INTO produtos (nome, categoria, quantidade, preco)

    VALUES ('Smarphone Samsung S24', 'eletrônicos', 50, 2500.00),
           ('Notebook Dell Inpiron', 'Infornática', 15, 4200.00),
           ('Cadeira gamer RGB', 'Móveis', 10, 1200.00)
           
    `)
    console.log('Tabela criada e estoque abastecido!')

    // Passo 6: Buscar totos os produtos - r - Read

    const inventario = await db.all('SELECT * FROM produtos');


    // console.log("inventário:")

    console.table(inventario)

    const produtoEspecifico = await db.get('SELECT preco FROM produtos WHERE id = 2')

    console.log(produtoEspecifico)


    // Atualização de dados (u - Update)

    await db.run(
        
        `UPDATE produtos   --Atualize a tabela produtos 
        SET preco = 4500.00  --definindo novo preço para 4500.00 
        WHERE id = 2`)
// Sempre usar o WHERE para evitar atualizar todos os registros da tabela

console.log('Preço do notebook atualizado!')

// consultar novamente para verificar a atualização

const produtoAtualizado = await db.get(`
    
    SELECT * FROM produtos WHERE id = 2
    `)

console.table(produtoAtualizado)

// Atualizando varios campos......

await db.run(`
    UPDATE produtos
    SET preco = 5100.23, quantidade = 30
    WHERE id = 2
`)


// .......Remover um produto (D - Delete)

await db.run(`
    DELETE FROM produtos
    WHERE id = 3
`)


// Criar um novo produto....

await db.exec(`
    INSERT INTO produtos (nome, categoria, quantidade, preco)
    VALUES ('Mouse Logitech', 'informática', 10, 40.00)
`);

};

criarBanco();