# frozen_string_literal: true

module ProdutosValidations
  extend ActiveSupport::Concern
  included do
   validates :nome_produto, presence: true, length: { minimum: 3, maximum: 50 }
   validates :preco_produto, presence: true, length: { minimum: 3, maximum: 30 }
   validates :descricao_produto, presence: true, length: { minimum: 3, maximum: 150 }
  end
end
