class AddNomeToClienteCadastros < ActiveRecord::Migration[8.1]
  def change
    add_column :cliente_cadastros, :nome, :string, limit: 50
  end
end
