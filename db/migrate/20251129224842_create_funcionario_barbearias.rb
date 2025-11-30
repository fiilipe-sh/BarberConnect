class CreateFuncionarioBarbearias < ActiveRecord::Migration[8.1]
  def change
    create_table :funcionario_barbearias do |t|
      t.references :barbearia, null: false, foreign_key: { to_table: :informacao_barbearia }
      t.string :nome_funcionario, null: false
      t.string :foto_funcionario, null: false

      t.timestamps
    end
  end
end
