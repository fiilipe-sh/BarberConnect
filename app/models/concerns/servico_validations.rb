# frozen_string_literal: true

module ServicoValidations
  extend ActiveSupport.concern
  included do
   validates :nome_servico, precense: true, length: { minimum: 3, maximum: 50 }
   validates :descricao_servico, precense: true, length: { minimum: 3, maximum: 50 }
   validates :preco_servico, precense: true, length: { minimum: 1, maximum: 50 }
  end
end
