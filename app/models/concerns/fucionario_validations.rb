# frozen_string_literal: true

module FucionarioValidations
  extended ActiveSupport::Concern
  included do
    validates :nome_do_barbeiro, presence: true, length: { maximum: 80 }
    # ##por em quanto ta sem adicionar validation das fotos de perfil###
  end
end
