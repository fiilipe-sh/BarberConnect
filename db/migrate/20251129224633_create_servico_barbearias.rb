class CreateServicoBarbearias < ActiveRecord::Migration[8.1]
  def change
    create_table :servico_barbearias do |t|
      t.references :barbearia, null: false, foreign_key: { to_table: :informacao_barbearia }
      t.string :nome_servico, null: false
      t.string :descricao_servico, null: false
      t.float :preco_servico, null: false

      t.timestamps
    end
  end
end
