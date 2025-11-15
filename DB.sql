select * from usuarios;

CREATE TABLE categorias_servicos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR NOT NULL,
    descricao TEXT
);

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR NOT NULL,
    email VARCHAR NOT NULL,
    senha VARCHAR NOT NULL,
    telefone VARCHAR,
    endereco VARCHAR,
    observacao TEXT,
    eh_prestador BOOLEAN,
    categoria_id INTEGER,
    valor_hora NUMERIC,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

CREATE TABLE solicitacoes (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER,
    categoria_id INTEGER,
    descricao TEXT NOT NULL,
    data_desejada DATE,
    horario_desejado VARCHAR,
    status VARCHAR,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    endereco VARCHAR
);

CREATE TABLE propostas (
    id SERIAL PRIMARY KEY,
    solicitacao_id INTEGER,
    prestador_id INTEGER,
    valor_proposto NUMERIC NOT NULL,
    descricao TEXT,
    prazo_estiamdo VARCHAR,
    status VARCHAR,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    finalizado BOOLEAN
);

CREATE TABLE avaliacoes (
    id SERIAL PRIMARY KEY,
    prestador_id INTEGER,
    cliente_id INTEGER,
    solicitacao_id INTEGER,
    nota INTEGER,
    comentario TEXT,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

ALTER TABLE usuarios
    ADD CONSTRAINT fk_usuarios_categoria
    FOREIGN KEY (categoria_id)
    REFERENCES categorias_servicos(id);

ALTER TABLE solicitacoes
    ADD CONSTRAINT fk_solicitacoes_cliente
    FOREIGN KEY (cliente_id)
    REFERENCES usuarios(id);

ALTER TABLE solicitacoes
    ADD CONSTRAINT fk_solicitacoes_categoria
    FOREIGN KEY (categoria_id)
    REFERENCES categorias_servicos(id);

ALTER TABLE propostas
    ADD CONSTRAINT fk_propostas_solicitacao
    FOREIGN KEY (solicitacao_id)
    REFERENCES solicitacoes(id);

ALTER TABLE propostas
    ADD CONSTRAINT fk_propostas_prestador
    FOREIGN KEY (prestador_id)
    REFERENCES usuarios(id);

ALTER TABLE avaliacoes
    ADD CONSTRAINT fk_avaliacoes_prestador
    FOREIGN KEY (prestador_id)
    REFERENCES usuarios(id);

ALTER TABLE avaliacoes
    ADD CONSTRAINT fk_avaliacoes_cliente
    FOREIGN KEY (cliente_id)
    REFERENCES usuarios(id);

ALTER TABLE avaliacoes
    ADD CONSTRAINT fk_avaliacoes_solicitacao
    FOREIGN KEY (solicitacao_id)
    REFERENCES solicitacoes(id);

INSERT INTO categorias_servicos (id, nome, descricao) VALUES
    (1, 'Eletricista', 'Serviços elétricos residenciais e comerciais'),
    (2, 'Encanador', 'Serviços hidráulicos e de encanamento'),
    (3, 'Pedreiro',   'Serviços de construção e reforma'),
    (4, 'Pintor',     'Serviços de pintura residencial e comercial'),
    (5, 'Marceneiro', 'Serviços de marcenaria e móveis'),
    (6, 'Jardineiro', 'Serviços de jardinagem e paisagismo'),
    (7, 'Diarista',   'Serviços de limpeza doméstica'),
    (8, 'Chaveiro',   'Serviços de chaveiro 24 horas');

SELECT setval('categorias_servicos_id_seq', (SELECT MAX(id) FROM categorias_servicos));

