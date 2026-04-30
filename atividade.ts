// --- 1. CLASSES BASE (FOCO: ENCAPSULAMENTO) ---

/**
 * Representa um Paciente com proteção de dados.
 * Atributos privados impedem modificações externas sem validação.
 */
class Paciente {
  private _nome: string;
  private _idade: number;

  constructor(nome: string, idade: number) {
    this._nome = nome;
    this.validarIdade(idade); // Garante a integridade na criação
    this._idade = idade;
  }

  // Método privado de validação (lógica interna da classe)
  private validarIdade(idade: number): void {
    if (idade < 0) throw new Error("Idade não pode ser negativa.");
  }

  // Getters: Acesso seguro e somente leitura para o mundo externo
  get nome(): string {
    return this._nome;
  }
  get idade(): number {
    return this._idade;
  }
}

/**
 * Representa um Médico com validação de registro profissional (CRM).
 */
class Medico {
  private _nome: string;
  private _crm!: string;

  constructor(nome: string, crm: string) {
    this._nome = nome;
    this.setCRM(crm);
  }

  private setCRM(crm: string): void {
    // Validação de regra de negócio para o CRM
    if (crm.length < 4) throw new Error("CRM inválido.");
    this._crm = crm;
  }

  get nome(): string {
    return this._nome;
  }
  get crm(): string {
    return this._crm;
  }
}

/**
 * Classe simples usando shorthand constructor (parâmetros privados no construtor)
 */
class Medicamento {
  constructor(
    private _nome: string,
    private _dosagem: string,
  ) {}

  get resumo(): string {
    return `${this._nome} (${this._dosagem})`;
  }
}

// --- 2. CLASSE CONSULTA (FOCO: COMPOSIÇÃO) ---

/**
 * Esta classe exemplifica a COMPOSIÇÃO: uma Consulta "tem um" Paciente e um Médico.
 * Ela coordena a relação entre esses objetos sem violar o encapsulamento deles.
 */
class Consulta {
  private _paciente: Paciente;
  private _medico: Medico;
  private _medicamentos: Medicamento[] = []; // Lista de objetos (composição múltipla)
  private _data: Date = new Date();

  constructor(paciente: Paciente, medico: Medico) {
    this._paciente = paciente;
    this._medico = medico;
  }

  public adicionarMedicamento(med: Medicamento) {
    this._medicamentos.push(med);
  }

  /**
   * Lógica de Negócio: Gera um relatório acessando os Getters dos objetos internos.
   * Não acessa atributos privados (_nome, _idade) diretamente.
   */
  public gerarResumo(): string {
    const meds =
      this._medicamentos.length > 0
        ? this._medicamentos.map((m) => m.resumo).join(", ")
        : "Nenhum";

    return `Paciente: ${this._paciente.nome} | Médico: ${this._medico.nome} | Prescrição: ${meds}`;
  }
}

// --- 3. EXECUÇÃO E TESTES (SIMULADOR DE TRANSAÇÃO) ---

try {
  // Instanciação dos objetos base
  const p1 = new Paciente("João", 18);
  const m1 = new Medico("Ana", "12345-BA");

  // Criação da estrutura complexa via composição
  const minhaConsulta = new Consulta(p1, m1);
  minhaConsulta.adicionarMedicamento(new Medicamento("Dipirona", "1g"));

  // Exibição do resultado final (Lógica de Negócio)
  console.log(minhaConsulta.gerarResumo());
} catch (error: any) {
  // Tratamento de erros para capturar violações de validação/encapsulamento
  console.error("Erro na transação:", error.message);
}
