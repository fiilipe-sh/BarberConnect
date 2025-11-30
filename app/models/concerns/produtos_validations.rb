# frozen_string_literal: true

module ProdutosValidations
  extend ActiveSupport::Concern
  included do
   validates :nome_produto
   validates :preco_produto
   validates :descricao_produto
  end
end
