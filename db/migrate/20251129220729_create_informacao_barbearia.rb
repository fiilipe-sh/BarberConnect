class CreateInformacaoBarbearia < ActiveRecord::Migration[8.1]
  def change
    create_table :informacao_barbearia do |t|
      t.string :nome_completo_gerente
      t.string :nome_da_barbearia
      t.string :foto_de_perfil_barbearia
      t.string :descricao_da_barbearia
      t.string :endereco_da_barbearia
      t.string :telefone_da_barbearia
      t.string :comodidades_da_barbearia
      t.string :horario_de_abertura
      t.string :horario_de_fechamento
      t.float :preco_maximo
      t.float :preco_minimo

      t.timestamps
    end
    add_index :informacao_barbearia, :foto_de_perfil_barbearia, unique: true
  end
end
