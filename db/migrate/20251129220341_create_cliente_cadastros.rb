class CreateClienteCadastros < ActiveRecord::Migration[8.1]
  def change
    create_table :cliente_cadastros do |t|
      t.string :cpf, limit: 11
      t.string :gmail, limit: 40
      t.string :telefone, limit: 30
      t.string :senha_hash

      t.timestamps
    end
    add_index :cliente_cadastros, :cpf, unique: true
    add_index :cliente_cadastros, :gmail, unique: true
  end
end
