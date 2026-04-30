# 🧪 Casos de Teste

## 🧪 Teste 1: Execução com Sucesso (Composição)

**Ação:** Execute o código com os dados padrão (Idade 18, CRM 12345-BA).

**Resultado esperado:**  
O terminal exibe o resumo:  
`Paciente: João | Médico: Ana | Prescrição: Dipirona (1g).`

**O que prova:**  
Que a classe `Consulta` está compondo corretamente os objetos `Paciente`, `Medico` e `Medicamento`.

---

## 🧪 Teste 2: Proteção de Dados (Encapsulamento)

**Ação:** No arquivo `atividade.ts`, mude a idade do paciente para `-10`.

**Resultado esperado:**  
O sistema deve lançar o erro:  
`Erro na transação: Idade não pode ser negativa.`

**O que prova:**  
O encapsulamento estrito está protegendo a integridade dos dados via validação.

---

## 🧪 Teste 3: Validação de CRM

**Ação:** Mude o CRM do médico para `"ABC"`.

**Resultado esperado:**  
O sistema deve lançar o erro:  
`Erro na transação: CRM inválido.`

**O que prova:**  
A lógica de negócio está impedindo a criação de entidades com dados incompletos.

---

## 🧪 Teste 4: Verificação de Atributos Privados

**Ação:** Tente acessar `p1._idade` fora da classe.

**Resultado esperado:**  
O editor (VS Code) deve mostrar erro de compilação informando que o atributo é privado.

**O que prova:**  
Os dados sensíveis estão ocultos, atendendo ao critério de avaliação.
