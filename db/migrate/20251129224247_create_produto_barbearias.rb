class CreateProdutoBarbearias < ActiveRecord::Migration[8.1]
  def change
    create_table :produto_barbearias do |t|
      t.references :barbearia, null: false, foreign_key: { to_table: :informacao_barbearia }
      t.string :nome_produto, null: false
      t.float :preco_produto, null: false
      t.string :descricao_produto, null: false

      t.timestamps
    end
  end
end
