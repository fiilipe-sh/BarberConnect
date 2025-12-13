module ClienteValidations
  extend ActiveSupport::Concern  # Permitir incluir o módulo facilmente no model Permitir usar o bloco

  included do
    validates :nome, presence: true, length: { minimum: 3, maximum: 50 }
    validates :cpf, presence: true, length:  { is: 11 }, uniqueness: true
    validates :gmail, presence: true, length:  { minimum: 3, maximum: 255 }, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
    validates :telefone, presence: true, length:  { minimum: 10, maximum: 25 }, uniqueness: true

    before_validation :cpf_telefone_to_string
  end

  private

  def cpf_telefone_to_string
    self.cpf = cpf.to_s if cpf.present?
    self.telefone = telefone.to_s if telefone.present?
  end
end
