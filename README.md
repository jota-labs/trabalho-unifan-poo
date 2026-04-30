Guia de Testes - Simulador de Transações de Saúde

Este documento descreve como configurar o ambiente e validar os requisitos de **Encapsulamento** e **Composição** solicitados na atividade.

## 1. Configuração do Ambiente

Para executar este projeto, é necessário ter o **Node.js** instalado em sua máquina.

### Passo a Passo:

1.  **Crie uma pasta para o projeto** e coloque o arquivo `atividade.ts` dentro dela.
2.  **Abra o terminal** na pasta do projeto e execute os seguintes comandos para configurar as dependências de desenvolvimento:

    ```bash
    # Inicializa o projeto Node.js
    npm init -y

    # Instala o TypeScript e as definições de tipo para o Node
    npm install typescript @types/node tsx -D
    ```

3.  **Certifique-se** de que os arquivos `package.json` e a pasta `node_modules` foram criados corretamente na raiz da pasta.

---

## 2. Como Executar

Para rodar a aplicação diretamente via terminal sem precisar compilar manualmente para JS, utilize o `tsx`:

```bash
npx tsx atividade.ts
```
