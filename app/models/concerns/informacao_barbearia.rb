# frozen_string_literal: true

module InformacaoBarbearia
  extend ActiveSupport::Concern
  included do
    validates :nome_completo_gerente, precense: true, length: { minimum: 3, maximum: 100 }
   validates :nome_da_barbearia, precense: true, length: { minimum: 2, maximum: 30 }
    ##foto de perfil precisa ser ajeitada
   validates :descricao_da_barbearia, precense: true, length: { minimum: 40, maximum: 600}
   validates :endereco_da_barbearia, precense: true, length: {minimum: 1, maximum: 100}, uniqueness: true
   validates :telefone_da_barbearia, precense: true, length: {minimum: 9, maximum: 20}, uniqueness: true
   validates :comodidades_da_barbearia, precense: true, length: {minimum: 3, maximum: 100}
   validates :horario_de_abertura, precense: true, length: {minimum: 1, maximum: 4}
   validates :horario_de_fechamento, precense: true, length: {minimum: 1, maximum: 4}
   validates :preco_maximo, precense: true, length: {minimum: 3, maximum: 20}
   validates :preco_minimo, precense: true, length: {minimum: 3, maximum: 20}
  end
end
